# `dataAwsTimestreaminfluxdbDbBackups` Submodule <a name="`dataAwsTimestreaminfluxdbDbBackups` Submodule" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsTimestreaminfluxdbDbBackups <a name="DataAwsTimestreaminfluxdbDbBackups" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups | aws_timestreaminfluxdb_db_backups}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new DataAwsTimestreaminfluxdbDbBackups(Construct Scope, string Id, DataAwsTimestreaminfluxdbDbBackupsConfig Config = null);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig">DataAwsTimestreaminfluxdbDbBackupsConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Optional</sup> <a name="Config" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig">DataAwsTimestreaminfluxdbDbBackupsConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetDbResourceId">ResetDbResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetRegion">ResetRegion</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `ResetDbResourceId` <a name="ResetDbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetDbResourceId"></a>

```csharp
private void ResetDbResourceId()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetRegion"></a>

```csharp
private void ResetRegion()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsTimestreaminfluxdbDbBackups resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Aws;

DataAwsTimestreaminfluxdbDbBackups.IsConstruct(object X);
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Aws;

DataAwsTimestreaminfluxdbDbBackups.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Aws;

DataAwsTimestreaminfluxdbDbBackups.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Aws;

DataAwsTimestreaminfluxdbDbBackups.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataAwsTimestreaminfluxdbDbBackups resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsTimestreaminfluxdbDbBackups to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsTimestreaminfluxdbDbBackups that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsTimestreaminfluxdbDbBackups to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.backups">Backups</a></code> | <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList">DataAwsTimestreaminfluxdbDbBackupsBackupsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceIdInput">DbResourceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.regionInput">RegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceId">DbResourceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.region">Region</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Backups`<sup>Required</sup> <a name="Backups" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.backups"></a>

```csharp
public DataAwsTimestreaminfluxdbDbBackupsBackupsList Backups { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList">DataAwsTimestreaminfluxdbDbBackupsBackupsList</a>

---

##### `DbResourceIdInput`<sup>Optional</sup> <a name="DbResourceIdInput" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceIdInput"></a>

```csharp
public string DbResourceIdInput { get; }
```

- *Type:* string

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.regionInput"></a>

```csharp
public string RegionInput { get; }
```

- *Type:* string

---

##### `DbResourceId`<sup>Required</sup> <a name="DbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceId"></a>

```csharp
public string DbResourceId { get; }
```

- *Type:* string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.region"></a>

```csharp
public string Region { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsTimestreaminfluxdbDbBackupsBackups <a name="DataAwsTimestreaminfluxdbDbBackupsBackups" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new DataAwsTimestreaminfluxdbDbBackupsBackups {

};
```


### DataAwsTimestreaminfluxdbDbBackupsConfig <a name="DataAwsTimestreaminfluxdbDbBackupsConfig" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new DataAwsTimestreaminfluxdbDbBackupsConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string DbResourceId = null,
    string Region = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dbResourceId">DbResourceId</a></code> | <code>string</code> | The id of the DB instance or DB cluster to list backups for. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.region">Region</a></code> | <code>string</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `DbResourceId`<sup>Optional</sup> <a name="DbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dbResourceId"></a>

```csharp
public string DbResourceId { get; set; }
```

- *Type:* string

The id of the DB instance or DB cluster to list backups for.

If omitted, all backups in the account and Region are returned.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#db_resource_id | DataAwsTimestreaminfluxdbDbBackups#db_resource_id}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.region"></a>

```csharp
public string Region { get; set; }
```

- *Type:* string

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#region | DataAwsTimestreaminfluxdbDbBackups#region}

---

## Classes <a name="Classes" id="Classes"></a>

### DataAwsTimestreaminfluxdbDbBackupsBackupsList <a name="DataAwsTimestreaminfluxdbDbBackupsBackupsList" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new DataAwsTimestreaminfluxdbDbBackupsBackupsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.get"></a>

```csharp
private DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference <a name="DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.dbResourceId">DbResourceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.deploymentType">DeploymentType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.engineType">EngineType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.expiresAfter">ExpiresAfter</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.kmsKeyId">KmsKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups">DataAwsTimestreaminfluxdbDbBackupsBackups</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `DbResourceId`<sup>Required</sup> <a name="DbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.dbResourceId"></a>

```csharp
public string DbResourceId { get; }
```

- *Type:* string

---

##### `DeploymentType`<sup>Required</sup> <a name="DeploymentType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.deploymentType"></a>

```csharp
public string DeploymentType { get; }
```

- *Type:* string

---

##### `EngineType`<sup>Required</sup> <a name="EngineType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.engineType"></a>

```csharp
public string EngineType { get; }
```

- *Type:* string

---

##### `ExpiresAfter`<sup>Required</sup> <a name="ExpiresAfter" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.expiresAfter"></a>

```csharp
public string ExpiresAfter { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `KmsKeyId`<sup>Required</sup> <a name="KmsKeyId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.kmsKeyId"></a>

```csharp
public string KmsKeyId { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.internalValue"></a>

```csharp
public DataAwsTimestreaminfluxdbDbBackupsBackups InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups">DataAwsTimestreaminfluxdbDbBackupsBackups</a>

---



