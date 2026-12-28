# `securityhubInsight` Submodule <a name="`securityhubInsight` Submodule" id="@cdktn/provider-aws.securityhubInsight"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityhubInsight <a name="SecurityhubInsight" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight | aws_securityhub_insight}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsight;

SecurityhubInsight.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .filters(SecurityhubInsightFilters)
    .groupByAttribute(java.lang.String)
    .name(java.lang.String)
//  .id(java.lang.String)
//  .region(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.filters">filters</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | filters block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.groupByAttribute">groupByAttribute</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#group_by_attribute \| SecurityhubInsight#group_by_attribute}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#name \| SecurityhubInsight#name}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id \| SecurityhubInsight#id}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.region">region</a></code> | <code>java.lang.String</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.filters"></a>

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

filters block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#filters | SecurityhubInsight#filters}

---

##### `groupByAttribute`<sup>Required</sup> <a name="groupByAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.groupByAttribute"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#group_by_attribute | SecurityhubInsight#group_by_attribute}.

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#name | SecurityhubInsight#name}.

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.region"></a>

- *Type:* java.lang.String

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#region | SecurityhubInsight#region}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters">putFilters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetId">resetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetRegion">resetRegion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putFilters` <a name="putFilters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters"></a>

```java
public void putFilters(SecurityhubInsightFilters value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---

##### `resetId` <a name="resetId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetId"></a>

```java
public void resetId()
```

##### `resetRegion` <a name="resetRegion" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetRegion"></a>

```java
public void resetRegion()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isConstruct"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsight;

SecurityhubInsight.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformElement"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsight;

SecurityhubInsight.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformResource"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsight;

SecurityhubInsight.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsight;

SecurityhubInsight.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),SecurityhubInsight.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the SecurityhubInsight to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing SecurityhubInsight that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the SecurityhubInsight to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.filters">filters</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.filtersInput">filtersInput</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput">groupByAttributeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.regionInput">regionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.groupByAttribute">groupByAttribute</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.region">region</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.filters"></a>

```java
public SecurityhubInsightFiltersOutputReference getFilters();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a>

---

##### `filtersInput`<sup>Optional</sup> <a name="filtersInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.filtersInput"></a>

```java
public SecurityhubInsightFilters getFiltersInput();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---

##### `groupByAttributeInput`<sup>Optional</sup> <a name="groupByAttributeInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput"></a>

```java
public java.lang.String getGroupByAttributeInput();
```

- *Type:* java.lang.String

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `regionInput`<sup>Optional</sup> <a name="regionInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.regionInput"></a>

```java
public java.lang.String getRegionInput();
```

- *Type:* java.lang.String

---

##### `groupByAttribute`<sup>Required</sup> <a name="groupByAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.groupByAttribute"></a>

```java
public java.lang.String getGroupByAttribute();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.region"></a>

```java
public java.lang.String getRegion();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityhubInsightConfig <a name="SecurityhubInsightConfig" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightConfig;

SecurityhubInsightConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .filters(SecurityhubInsightFilters)
    .groupByAttribute(java.lang.String)
    .name(java.lang.String)
//  .id(java.lang.String)
//  .region(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.filters">filters</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | filters block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute">groupByAttribute</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#group_by_attribute \| SecurityhubInsight#group_by_attribute}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#name \| SecurityhubInsight#name}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.id">id</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id \| SecurityhubInsight#id}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.region">region</a></code> | <code>java.lang.String</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.filters"></a>

```java
public SecurityhubInsightFilters getFilters();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

filters block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#filters | SecurityhubInsight#filters}

---

##### `groupByAttribute`<sup>Required</sup> <a name="groupByAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute"></a>

```java
public java.lang.String getGroupByAttribute();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#group_by_attribute | SecurityhubInsight#group_by_attribute}.

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#name | SecurityhubInsight#name}.

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.region"></a>

```java
public java.lang.String getRegion();
```

- *Type:* java.lang.String

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#region | SecurityhubInsight#region}

---

### SecurityhubInsightFilters <a name="SecurityhubInsightFilters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFilters;

SecurityhubInsightFilters.builder()
//  .awsAccountId(IResolvable|java.util.List<SecurityhubInsightFiltersAwsAccountId>)
//  .awsAccountName(IResolvable|java.util.List<SecurityhubInsightFiltersAwsAccountName>)
//  .companyName(IResolvable|java.util.List<SecurityhubInsightFiltersCompanyName>)
//  .complianceAssociatedStandardsId(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceAssociatedStandardsId>)
//  .complianceSecurityControlId(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlId>)
//  .complianceSecurityControlParametersName(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlParametersName>)
//  .complianceSecurityControlParametersValue(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlParametersValue>)
//  .complianceStatus(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceStatus>)
//  .confidence(IResolvable|java.util.List<SecurityhubInsightFiltersConfidence>)
//  .createdAt(IResolvable|java.util.List<SecurityhubInsightFiltersCreatedAt>)
//  .criticality(IResolvable|java.util.List<SecurityhubInsightFiltersCriticality>)
//  .description(IResolvable|java.util.List<SecurityhubInsightFiltersDescription>)
//  .findingProviderFieldsConfidence(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsConfidence>)
//  .findingProviderFieldsCriticality(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsCriticality>)
//  .findingProviderFieldsRelatedFindingsId(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId>)
//  .findingProviderFieldsRelatedFindingsProductArn(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn>)
//  .findingProviderFieldsSeverityLabel(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel>)
//  .findingProviderFieldsSeverityOriginal(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal>)
//  .findingProviderFieldsTypes(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsTypes>)
//  .firstObservedAt(IResolvable|java.util.List<SecurityhubInsightFiltersFirstObservedAt>)
//  .generatorId(IResolvable|java.util.List<SecurityhubInsightFiltersGeneratorId>)
//  .id(IResolvable|java.util.List<SecurityhubInsightFiltersId>)
//  .keyword(IResolvable|java.util.List<SecurityhubInsightFiltersKeyword>)
//  .lastObservedAt(IResolvable|java.util.List<SecurityhubInsightFiltersLastObservedAt>)
//  .malwareName(IResolvable|java.util.List<SecurityhubInsightFiltersMalwareName>)
//  .malwarePath(IResolvable|java.util.List<SecurityhubInsightFiltersMalwarePath>)
//  .malwareState(IResolvable|java.util.List<SecurityhubInsightFiltersMalwareState>)
//  .malwareType(IResolvable|java.util.List<SecurityhubInsightFiltersMalwareType>)
//  .networkDestinationDomain(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationDomain>)
//  .networkDestinationIpv4(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationIpv4>)
//  .networkDestinationIpv6(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationIpv6>)
//  .networkDestinationPort(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationPort>)
//  .networkDirection(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDirection>)
//  .networkProtocol(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkProtocol>)
//  .networkSourceDomain(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceDomain>)
//  .networkSourceIpv4(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceIpv4>)
//  .networkSourceIpv6(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceIpv6>)
//  .networkSourceMac(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceMac>)
//  .networkSourcePort(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourcePort>)
//  .noteText(IResolvable|java.util.List<SecurityhubInsightFiltersNoteText>)
//  .noteUpdatedAt(IResolvable|java.util.List<SecurityhubInsightFiltersNoteUpdatedAt>)
//  .noteUpdatedBy(IResolvable|java.util.List<SecurityhubInsightFiltersNoteUpdatedBy>)
//  .processLaunchedAt(IResolvable|java.util.List<SecurityhubInsightFiltersProcessLaunchedAt>)
//  .processName(IResolvable|java.util.List<SecurityhubInsightFiltersProcessName>)
//  .processParentPid(IResolvable|java.util.List<SecurityhubInsightFiltersProcessParentPid>)
//  .processPath(IResolvable|java.util.List<SecurityhubInsightFiltersProcessPath>)
//  .processPid(IResolvable|java.util.List<SecurityhubInsightFiltersProcessPid>)
//  .processTerminatedAt(IResolvable|java.util.List<SecurityhubInsightFiltersProcessTerminatedAt>)
//  .productArn(IResolvable|java.util.List<SecurityhubInsightFiltersProductArn>)
//  .productFields(IResolvable|java.util.List<SecurityhubInsightFiltersProductFields>)
//  .productName(IResolvable|java.util.List<SecurityhubInsightFiltersProductName>)
//  .recommendationText(IResolvable|java.util.List<SecurityhubInsightFiltersRecommendationText>)
//  .recordState(IResolvable|java.util.List<SecurityhubInsightFiltersRecordState>)
//  .relatedFindingsId(IResolvable|java.util.List<SecurityhubInsightFiltersRelatedFindingsId>)
//  .relatedFindingsProductArn(IResolvable|java.util.List<SecurityhubInsightFiltersRelatedFindingsProductArn>)
//  .resourceAwsEc2InstanceIamInstanceProfileArn(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn>)
//  .resourceAwsEc2InstanceImageId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceImageId>)
//  .resourceAwsEc2InstanceIpv4Addresses(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses>)
//  .resourceAwsEc2InstanceIpv6Addresses(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses>)
//  .resourceAwsEc2InstanceKeyName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName>)
//  .resourceAwsEc2InstanceLaunchedAt(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt>)
//  .resourceAwsEc2InstanceSubnetId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId>)
//  .resourceAwsEc2InstanceType(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceType>)
//  .resourceAwsEc2InstanceVpcId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId>)
//  .resourceAwsIamAccessKeyCreatedAt(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt>)
//  .resourceAwsIamAccessKeyStatus(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus>)
//  .resourceAwsIamAccessKeyUserName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName>)
//  .resourceAwsS3BucketOwnerId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsS3BucketOwnerId>)
//  .resourceAwsS3BucketOwnerName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsS3BucketOwnerName>)
//  .resourceContainerImageId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerImageId>)
//  .resourceContainerImageName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerImageName>)
//  .resourceContainerLaunchedAt(IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerLaunchedAt>)
//  .resourceContainerName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerName>)
//  .resourceDetailsOther(IResolvable|java.util.List<SecurityhubInsightFiltersResourceDetailsOther>)
//  .resourceId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceId>)
//  .resourcePartition(IResolvable|java.util.List<SecurityhubInsightFiltersResourcePartition>)
//  .resourceRegion(IResolvable|java.util.List<SecurityhubInsightFiltersResourceRegion>)
//  .resourceTags(IResolvable|java.util.List<SecurityhubInsightFiltersResourceTags>)
//  .resourceType(IResolvable|java.util.List<SecurityhubInsightFiltersResourceType>)
//  .severityLabel(IResolvable|java.util.List<SecurityhubInsightFiltersSeverityLabel>)
//  .sourceUrl(IResolvable|java.util.List<SecurityhubInsightFiltersSourceUrl>)
//  .threatIntelIndicatorCategory(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorCategory>)
//  .threatIntelIndicatorLastObservedAt(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt>)
//  .threatIntelIndicatorSource(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorSource>)
//  .threatIntelIndicatorSourceUrl(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl>)
//  .threatIntelIndicatorType(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorType>)
//  .threatIntelIndicatorValue(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorValue>)
//  .title(IResolvable|java.util.List<SecurityhubInsightFiltersTitle>)
//  .type(IResolvable|java.util.List<SecurityhubInsightFiltersType>)
//  .updatedAt(IResolvable|java.util.List<SecurityhubInsightFiltersUpdatedAt>)
//  .userDefinedValues(IResolvable|java.util.List<SecurityhubInsightFiltersUserDefinedValues>)
//  .verificationState(IResolvable|java.util.List<SecurityhubInsightFiltersVerificationState>)
//  .workflowStatus(IResolvable|java.util.List<SecurityhubInsightFiltersWorkflowStatus>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId">awsAccountId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>></code> | aws_account_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName">awsAccountName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>></code> | aws_account_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.companyName">companyName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>></code> | company_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId">complianceAssociatedStandardsId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>></code> | compliance_associated_standards_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId">complianceSecurityControlId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>></code> | compliance_security_control_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName">complianceSecurityControlParametersName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>></code> | compliance_security_control_parameters_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue">complianceSecurityControlParametersValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>></code> | compliance_security_control_parameters_value block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus">complianceStatus</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>></code> | compliance_status block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.confidence">confidence</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>></code> | confidence block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.createdAt">createdAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>></code> | created_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.criticality">criticality</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>></code> | criticality block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.description">description</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>></code> | description block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence">findingProviderFieldsConfidence</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>></code> | finding_provider_fields_confidence block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality">findingProviderFieldsCriticality</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>></code> | finding_provider_fields_criticality block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId">findingProviderFieldsRelatedFindingsId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>></code> | finding_provider_fields_related_findings_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn">findingProviderFieldsRelatedFindingsProductArn</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>></code> | finding_provider_fields_related_findings_product_arn block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel">findingProviderFieldsSeverityLabel</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>></code> | finding_provider_fields_severity_label block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal">findingProviderFieldsSeverityOriginal</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>></code> | finding_provider_fields_severity_original block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes">findingProviderFieldsTypes</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>></code> | finding_provider_fields_types block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt">firstObservedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>></code> | first_observed_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.generatorId">generatorId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>></code> | generator_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.id">id</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>></code> | id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.keyword">keyword</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>></code> | keyword block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt">lastObservedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>></code> | last_observed_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareName">malwareName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>></code> | malware_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwarePath">malwarePath</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>></code> | malware_path block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareState">malwareState</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>></code> | malware_state block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareType">malwareType</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>></code> | malware_type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain">networkDestinationDomain</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>></code> | network_destination_domain block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpv4">networkDestinationIpv4</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>></code> | network_destination_ipv4 block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpv6">networkDestinationIpv6</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>></code> | network_destination_ipv6 block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort">networkDestinationPort</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>></code> | network_destination_port block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDirection">networkDirection</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>></code> | network_direction block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol">networkProtocol</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>></code> | network_protocol block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain">networkSourceDomain</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>></code> | network_source_domain block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpv4">networkSourceIpv4</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>></code> | network_source_ipv4 block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpv6">networkSourceIpv6</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>></code> | network_source_ipv6 block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac">networkSourceMac</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>></code> | network_source_mac block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort">networkSourcePort</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>></code> | network_source_port block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteText">noteText</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>></code> | note_text block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt">noteUpdatedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>></code> | note_updated_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy">noteUpdatedBy</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>></code> | note_updated_by block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt">processLaunchedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>></code> | process_launched_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processName">processName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>></code> | process_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processParentPid">processParentPid</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>></code> | process_parent_pid block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processPath">processPath</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>></code> | process_path block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processPid">processPid</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>></code> | process_pid block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt">processTerminatedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>></code> | process_terminated_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productArn">productArn</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>></code> | product_arn block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productFields">productFields</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>></code> | product_fields block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productName">productName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>></code> | product_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.recommendationText">recommendationText</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>></code> | recommendation_text block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.recordState">recordState</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>></code> | record_state block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId">relatedFindingsId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>></code> | related_findings_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn">relatedFindingsProductArn</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>></code> | related_findings_product_arn block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn">resourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>></code> | resource_aws_ec2_instance_iam_instance_profile_arn block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId">resourceAwsEc2InstanceImageId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>></code> | resource_aws_ec2_instance_image_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpv4Addresses">resourceAwsEc2InstanceIpv4Addresses</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>></code> | resource_aws_ec2_instance_ipv4_addresses block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpv6Addresses">resourceAwsEc2InstanceIpv6Addresses</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>></code> | resource_aws_ec2_instance_ipv6_addresses block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName">resourceAwsEc2InstanceKeyName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>></code> | resource_aws_ec2_instance_key_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt">resourceAwsEc2InstanceLaunchedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>></code> | resource_aws_ec2_instance_launched_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId">resourceAwsEc2InstanceSubnetId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>></code> | resource_aws_ec2_instance_subnet_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType">resourceAwsEc2InstanceType</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>></code> | resource_aws_ec2_instance_type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId">resourceAwsEc2InstanceVpcId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>></code> | resource_aws_ec2_instance_vpc_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt">resourceAwsIamAccessKeyCreatedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>></code> | resource_aws_iam_access_key_created_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus">resourceAwsIamAccessKeyStatus</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>></code> | resource_aws_iam_access_key_status block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName">resourceAwsIamAccessKeyUserName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>></code> | resource_aws_iam_access_key_user_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId">resourceAwsS3BucketOwnerId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>></code> | resource_aws_s3_bucket_owner_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName">resourceAwsS3BucketOwnerName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>></code> | resource_aws_s3_bucket_owner_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId">resourceContainerImageId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>></code> | resource_container_image_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName">resourceContainerImageName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>></code> | resource_container_image_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt">resourceContainerLaunchedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>></code> | resource_container_launched_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName">resourceContainerName</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>></code> | resource_container_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther">resourceDetailsOther</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>></code> | resource_details_other block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceId">resourceId</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>></code> | resource_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition">resourcePartition</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>></code> | resource_partition block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion">resourceRegion</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>></code> | resource_region block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceTags">resourceTags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>></code> | resource_tags block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceType">resourceType</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>></code> | resource_type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.severityLabel">severityLabel</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>></code> | severity_label block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl">sourceUrl</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>></code> | source_url block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory">threatIntelIndicatorCategory</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>></code> | threat_intel_indicator_category block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt">threatIntelIndicatorLastObservedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>></code> | threat_intel_indicator_last_observed_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource">threatIntelIndicatorSource</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>></code> | threat_intel_indicator_source block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl">threatIntelIndicatorSourceUrl</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>></code> | threat_intel_indicator_source_url block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType">threatIntelIndicatorType</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>></code> | threat_intel_indicator_type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue">threatIntelIndicatorValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>></code> | threat_intel_indicator_value block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.title">title</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>></code> | title block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.type">type</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>></code> | type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.updatedAt">updatedAt</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>></code> | updated_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.userDefinedValues">userDefinedValues</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>></code> | user_defined_values block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.verificationState">verificationState</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>></code> | verification_state block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus">workflowStatus</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>></code> | workflow_status block. |

---

##### `awsAccountId`<sup>Optional</sup> <a name="awsAccountId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersAwsAccountId> getAwsAccountId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>>

aws_account_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#aws_account_id | SecurityhubInsight#aws_account_id}

---

##### `awsAccountName`<sup>Optional</sup> <a name="awsAccountName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersAwsAccountName> getAwsAccountName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>>

aws_account_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#aws_account_name | SecurityhubInsight#aws_account_name}

---

##### `companyName`<sup>Optional</sup> <a name="companyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.companyName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersCompanyName> getCompanyName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>>

company_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#company_name | SecurityhubInsight#company_name}

---

##### `complianceAssociatedStandardsId`<sup>Optional</sup> <a name="complianceAssociatedStandardsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceAssociatedStandardsId> getComplianceAssociatedStandardsId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>>

compliance_associated_standards_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_associated_standards_id | SecurityhubInsight#compliance_associated_standards_id}

---

##### `complianceSecurityControlId`<sup>Optional</sup> <a name="complianceSecurityControlId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlId> getComplianceSecurityControlId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>>

compliance_security_control_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_security_control_id | SecurityhubInsight#compliance_security_control_id}

---

##### `complianceSecurityControlParametersName`<sup>Optional</sup> <a name="complianceSecurityControlParametersName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlParametersName> getComplianceSecurityControlParametersName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>>

compliance_security_control_parameters_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_security_control_parameters_name | SecurityhubInsight#compliance_security_control_parameters_name}

---

##### `complianceSecurityControlParametersValue`<sup>Optional</sup> <a name="complianceSecurityControlParametersValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlParametersValue> getComplianceSecurityControlParametersValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>>

compliance_security_control_parameters_value block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_security_control_parameters_value | SecurityhubInsight#compliance_security_control_parameters_value}

---

##### `complianceStatus`<sup>Optional</sup> <a name="complianceStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceStatus> getComplianceStatus();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>>

compliance_status block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_status | SecurityhubInsight#compliance_status}

---

##### `confidence`<sup>Optional</sup> <a name="confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.confidence"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersConfidence> getConfidence();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>>

confidence block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#confidence | SecurityhubInsight#confidence}

---

##### `createdAt`<sup>Optional</sup> <a name="createdAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.createdAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersCreatedAt> getCreatedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>>

created_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#created_at | SecurityhubInsight#created_at}

---

##### `criticality`<sup>Optional</sup> <a name="criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.criticality"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersCriticality> getCriticality();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>>

criticality block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#criticality | SecurityhubInsight#criticality}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.description"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersDescription> getDescription();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>>

description block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#description | SecurityhubInsight#description}

---

##### `findingProviderFieldsConfidence`<sup>Optional</sup> <a name="findingProviderFieldsConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsConfidence> getFindingProviderFieldsConfidence();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>>

finding_provider_fields_confidence block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_confidence | SecurityhubInsight#finding_provider_fields_confidence}

---

##### `findingProviderFieldsCriticality`<sup>Optional</sup> <a name="findingProviderFieldsCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsCriticality> getFindingProviderFieldsCriticality();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>>

finding_provider_fields_criticality block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_criticality | SecurityhubInsight#finding_provider_fields_criticality}

---

##### `findingProviderFieldsRelatedFindingsId`<sup>Optional</sup> <a name="findingProviderFieldsRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId> getFindingProviderFieldsRelatedFindingsId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>>

finding_provider_fields_related_findings_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_id | SecurityhubInsight#finding_provider_fields_related_findings_id}

---

##### `findingProviderFieldsRelatedFindingsProductArn`<sup>Optional</sup> <a name="findingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn> getFindingProviderFieldsRelatedFindingsProductArn();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>>

finding_provider_fields_related_findings_product_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_product_arn | SecurityhubInsight#finding_provider_fields_related_findings_product_arn}

---

##### `findingProviderFieldsSeverityLabel`<sup>Optional</sup> <a name="findingProviderFieldsSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel> getFindingProviderFieldsSeverityLabel();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>>

finding_provider_fields_severity_label block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_severity_label | SecurityhubInsight#finding_provider_fields_severity_label}

---

##### `findingProviderFieldsSeverityOriginal`<sup>Optional</sup> <a name="findingProviderFieldsSeverityOriginal" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal> getFindingProviderFieldsSeverityOriginal();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>>

finding_provider_fields_severity_original block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_severity_original | SecurityhubInsight#finding_provider_fields_severity_original}

---

##### `findingProviderFieldsTypes`<sup>Optional</sup> <a name="findingProviderFieldsTypes" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsTypes> getFindingProviderFieldsTypes();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>>

finding_provider_fields_types block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_types | SecurityhubInsight#finding_provider_fields_types}

---

##### `firstObservedAt`<sup>Optional</sup> <a name="firstObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFirstObservedAt> getFirstObservedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>>

first_observed_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#first_observed_at | SecurityhubInsight#first_observed_at}

---

##### `generatorId`<sup>Optional</sup> <a name="generatorId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.generatorId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersGeneratorId> getGeneratorId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>>

generator_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#generator_id | SecurityhubInsight#generator_id}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.id"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersId> getId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>>

id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `keyword`<sup>Optional</sup> <a name="keyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.keyword"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersKeyword> getKeyword();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>>

keyword block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#keyword | SecurityhubInsight#keyword}

---

##### `lastObservedAt`<sup>Optional</sup> <a name="lastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersLastObservedAt> getLastObservedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>>

last_observed_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#last_observed_at | SecurityhubInsight#last_observed_at}

---

##### `malwareName`<sup>Optional</sup> <a name="malwareName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersMalwareName> getMalwareName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>>

malware_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_name | SecurityhubInsight#malware_name}

---

##### `malwarePath`<sup>Optional</sup> <a name="malwarePath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwarePath"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersMalwarePath> getMalwarePath();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>>

malware_path block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_path | SecurityhubInsight#malware_path}

---

##### `malwareState`<sup>Optional</sup> <a name="malwareState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareState"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersMalwareState> getMalwareState();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>>

malware_state block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_state | SecurityhubInsight#malware_state}

---

##### `malwareType`<sup>Optional</sup> <a name="malwareType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareType"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersMalwareType> getMalwareType();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>>

malware_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_type | SecurityhubInsight#malware_type}

---

##### `networkDestinationDomain`<sup>Optional</sup> <a name="networkDestinationDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationDomain> getNetworkDestinationDomain();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>>

network_destination_domain block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_domain | SecurityhubInsight#network_destination_domain}

---

##### `networkDestinationIpv4`<sup>Optional</sup> <a name="networkDestinationIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpv4"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationIpv4> getNetworkDestinationIpv4();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>>

network_destination_ipv4 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_ipv4 | SecurityhubInsight#network_destination_ipv4}

---

##### `networkDestinationIpv6`<sup>Optional</sup> <a name="networkDestinationIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpv6"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationIpv6> getNetworkDestinationIpv6();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>>

network_destination_ipv6 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_ipv6 | SecurityhubInsight#network_destination_ipv6}

---

##### `networkDestinationPort`<sup>Optional</sup> <a name="networkDestinationPort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationPort> getNetworkDestinationPort();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>>

network_destination_port block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_port | SecurityhubInsight#network_destination_port}

---

##### `networkDirection`<sup>Optional</sup> <a name="networkDirection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDirection"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDirection> getNetworkDirection();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>>

network_direction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_direction | SecurityhubInsight#network_direction}

---

##### `networkProtocol`<sup>Optional</sup> <a name="networkProtocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkProtocol> getNetworkProtocol();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>>

network_protocol block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_protocol | SecurityhubInsight#network_protocol}

---

##### `networkSourceDomain`<sup>Optional</sup> <a name="networkSourceDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceDomain> getNetworkSourceDomain();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>>

network_source_domain block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_domain | SecurityhubInsight#network_source_domain}

---

##### `networkSourceIpv4`<sup>Optional</sup> <a name="networkSourceIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpv4"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceIpv4> getNetworkSourceIpv4();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>>

network_source_ipv4 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_ipv4 | SecurityhubInsight#network_source_ipv4}

---

##### `networkSourceIpv6`<sup>Optional</sup> <a name="networkSourceIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpv6"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceIpv6> getNetworkSourceIpv6();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>>

network_source_ipv6 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_ipv6 | SecurityhubInsight#network_source_ipv6}

---

##### `networkSourceMac`<sup>Optional</sup> <a name="networkSourceMac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceMac> getNetworkSourceMac();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>>

network_source_mac block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_mac | SecurityhubInsight#network_source_mac}

---

##### `networkSourcePort`<sup>Optional</sup> <a name="networkSourcePort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourcePort> getNetworkSourcePort();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>>

network_source_port block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_port | SecurityhubInsight#network_source_port}

---

##### `noteText`<sup>Optional</sup> <a name="noteText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteText"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNoteText> getNoteText();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>>

note_text block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#note_text | SecurityhubInsight#note_text}

---

##### `noteUpdatedAt`<sup>Optional</sup> <a name="noteUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNoteUpdatedAt> getNoteUpdatedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>>

note_updated_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#note_updated_at | SecurityhubInsight#note_updated_at}

---

##### `noteUpdatedBy`<sup>Optional</sup> <a name="noteUpdatedBy" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNoteUpdatedBy> getNoteUpdatedBy();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>>

note_updated_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#note_updated_by | SecurityhubInsight#note_updated_by}

---

##### `processLaunchedAt`<sup>Optional</sup> <a name="processLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessLaunchedAt> getProcessLaunchedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>>

process_launched_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_launched_at | SecurityhubInsight#process_launched_at}

---

##### `processName`<sup>Optional</sup> <a name="processName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessName> getProcessName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>>

process_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_name | SecurityhubInsight#process_name}

---

##### `processParentPid`<sup>Optional</sup> <a name="processParentPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processParentPid"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessParentPid> getProcessParentPid();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>>

process_parent_pid block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_parent_pid | SecurityhubInsight#process_parent_pid}

---

##### `processPath`<sup>Optional</sup> <a name="processPath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processPath"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessPath> getProcessPath();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>>

process_path block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_path | SecurityhubInsight#process_path}

---

##### `processPid`<sup>Optional</sup> <a name="processPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processPid"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessPid> getProcessPid();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>>

process_pid block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_pid | SecurityhubInsight#process_pid}

---

##### `processTerminatedAt`<sup>Optional</sup> <a name="processTerminatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessTerminatedAt> getProcessTerminatedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>>

process_terminated_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_terminated_at | SecurityhubInsight#process_terminated_at}

---

##### `productArn`<sup>Optional</sup> <a name="productArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productArn"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProductArn> getProductArn();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>>

product_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#product_arn | SecurityhubInsight#product_arn}

---

##### `productFields`<sup>Optional</sup> <a name="productFields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productFields"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProductFields> getProductFields();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>>

product_fields block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#product_fields | SecurityhubInsight#product_fields}

---

##### `productName`<sup>Optional</sup> <a name="productName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProductName> getProductName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>>

product_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#product_name | SecurityhubInsight#product_name}

---

##### `recommendationText`<sup>Optional</sup> <a name="recommendationText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.recommendationText"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersRecommendationText> getRecommendationText();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>>

recommendation_text block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#recommendation_text | SecurityhubInsight#recommendation_text}

---

##### `recordState`<sup>Optional</sup> <a name="recordState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.recordState"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersRecordState> getRecordState();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>>

record_state block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#record_state | SecurityhubInsight#record_state}

---

##### `relatedFindingsId`<sup>Optional</sup> <a name="relatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersRelatedFindingsId> getRelatedFindingsId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>>

related_findings_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#related_findings_id | SecurityhubInsight#related_findings_id}

---

##### `relatedFindingsProductArn`<sup>Optional</sup> <a name="relatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersRelatedFindingsProductArn> getRelatedFindingsProductArn();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>>

related_findings_product_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#related_findings_product_arn | SecurityhubInsight#related_findings_product_arn}

---

##### `resourceAwsEc2InstanceIamInstanceProfileArn`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn> getResourceAwsEc2InstanceIamInstanceProfileArn();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>>

resource_aws_ec2_instance_iam_instance_profile_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_iam_instance_profile_arn | SecurityhubInsight#resource_aws_ec2_instance_iam_instance_profile_arn}

---

##### `resourceAwsEc2InstanceImageId`<sup>Optional</sup> <a name="resourceAwsEc2InstanceImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceImageId> getResourceAwsEc2InstanceImageId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>>

resource_aws_ec2_instance_image_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_image_id | SecurityhubInsight#resource_aws_ec2_instance_image_id}

---

##### `resourceAwsEc2InstanceIpv4Addresses`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIpv4Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpv4Addresses"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses> getResourceAwsEc2InstanceIpv4Addresses();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>>

resource_aws_ec2_instance_ipv4_addresses block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_ipv4_addresses | SecurityhubInsight#resource_aws_ec2_instance_ipv4_addresses}

---

##### `resourceAwsEc2InstanceIpv6Addresses`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIpv6Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpv6Addresses"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses> getResourceAwsEc2InstanceIpv6Addresses();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>>

resource_aws_ec2_instance_ipv6_addresses block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_ipv6_addresses | SecurityhubInsight#resource_aws_ec2_instance_ipv6_addresses}

---

##### `resourceAwsEc2InstanceKeyName`<sup>Optional</sup> <a name="resourceAwsEc2InstanceKeyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName> getResourceAwsEc2InstanceKeyName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>>

resource_aws_ec2_instance_key_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_key_name | SecurityhubInsight#resource_aws_ec2_instance_key_name}

---

##### `resourceAwsEc2InstanceLaunchedAt`<sup>Optional</sup> <a name="resourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt> getResourceAwsEc2InstanceLaunchedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>>

resource_aws_ec2_instance_launched_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_launched_at | SecurityhubInsight#resource_aws_ec2_instance_launched_at}

---

##### `resourceAwsEc2InstanceSubnetId`<sup>Optional</sup> <a name="resourceAwsEc2InstanceSubnetId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId> getResourceAwsEc2InstanceSubnetId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>>

resource_aws_ec2_instance_subnet_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_subnet_id | SecurityhubInsight#resource_aws_ec2_instance_subnet_id}

---

##### `resourceAwsEc2InstanceType`<sup>Optional</sup> <a name="resourceAwsEc2InstanceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceType> getResourceAwsEc2InstanceType();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>>

resource_aws_ec2_instance_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_type | SecurityhubInsight#resource_aws_ec2_instance_type}

---

##### `resourceAwsEc2InstanceVpcId`<sup>Optional</sup> <a name="resourceAwsEc2InstanceVpcId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId> getResourceAwsEc2InstanceVpcId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>>

resource_aws_ec2_instance_vpc_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_vpc_id | SecurityhubInsight#resource_aws_ec2_instance_vpc_id}

---

##### `resourceAwsIamAccessKeyCreatedAt`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt> getResourceAwsIamAccessKeyCreatedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>>

resource_aws_iam_access_key_created_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_created_at | SecurityhubInsight#resource_aws_iam_access_key_created_at}

---

##### `resourceAwsIamAccessKeyStatus`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus> getResourceAwsIamAccessKeyStatus();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>>

resource_aws_iam_access_key_status block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_status | SecurityhubInsight#resource_aws_iam_access_key_status}

---

##### `resourceAwsIamAccessKeyUserName`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyUserName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName> getResourceAwsIamAccessKeyUserName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>>

resource_aws_iam_access_key_user_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_user_name | SecurityhubInsight#resource_aws_iam_access_key_user_name}

---

##### `resourceAwsS3BucketOwnerId`<sup>Optional</sup> <a name="resourceAwsS3BucketOwnerId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsS3BucketOwnerId> getResourceAwsS3BucketOwnerId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>>

resource_aws_s3_bucket_owner_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_id | SecurityhubInsight#resource_aws_s3_bucket_owner_id}

---

##### `resourceAwsS3BucketOwnerName`<sup>Optional</sup> <a name="resourceAwsS3BucketOwnerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsS3BucketOwnerName> getResourceAwsS3BucketOwnerName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>>

resource_aws_s3_bucket_owner_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_name | SecurityhubInsight#resource_aws_s3_bucket_owner_name}

---

##### `resourceContainerImageId`<sup>Optional</sup> <a name="resourceContainerImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerImageId> getResourceContainerImageId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>>

resource_container_image_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_image_id | SecurityhubInsight#resource_container_image_id}

---

##### `resourceContainerImageName`<sup>Optional</sup> <a name="resourceContainerImageName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerImageName> getResourceContainerImageName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>>

resource_container_image_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_image_name | SecurityhubInsight#resource_container_image_name}

---

##### `resourceContainerLaunchedAt`<sup>Optional</sup> <a name="resourceContainerLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerLaunchedAt> getResourceContainerLaunchedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>>

resource_container_launched_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_launched_at | SecurityhubInsight#resource_container_launched_at}

---

##### `resourceContainerName`<sup>Optional</sup> <a name="resourceContainerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerName> getResourceContainerName();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>>

resource_container_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_name | SecurityhubInsight#resource_container_name}

---

##### `resourceDetailsOther`<sup>Optional</sup> <a name="resourceDetailsOther" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceDetailsOther> getResourceDetailsOther();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>>

resource_details_other block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_details_other | SecurityhubInsight#resource_details_other}

---

##### `resourceId`<sup>Optional</sup> <a name="resourceId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceId"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceId> getResourceId();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>>

resource_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_id | SecurityhubInsight#resource_id}

---

##### `resourcePartition`<sup>Optional</sup> <a name="resourcePartition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourcePartition> getResourcePartition();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>>

resource_partition block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_partition | SecurityhubInsight#resource_partition}

---

##### `resourceRegion`<sup>Optional</sup> <a name="resourceRegion" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceRegion> getResourceRegion();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>>

resource_region block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_region | SecurityhubInsight#resource_region}

---

##### `resourceTags`<sup>Optional</sup> <a name="resourceTags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceTags"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceTags> getResourceTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>>

resource_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_tags | SecurityhubInsight#resource_tags}

---

##### `resourceType`<sup>Optional</sup> <a name="resourceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceType"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceType> getResourceType();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>>

resource_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_type | SecurityhubInsight#resource_type}

---

##### `severityLabel`<sup>Optional</sup> <a name="severityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.severityLabel"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersSeverityLabel> getSeverityLabel();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>>

severity_label block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#severity_label | SecurityhubInsight#severity_label}

---

##### `sourceUrl`<sup>Optional</sup> <a name="sourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersSourceUrl> getSourceUrl();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>>

source_url block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#source_url | SecurityhubInsight#source_url}

---

##### `threatIntelIndicatorCategory`<sup>Optional</sup> <a name="threatIntelIndicatorCategory" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorCategory> getThreatIntelIndicatorCategory();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>>

threat_intel_indicator_category block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_category | SecurityhubInsight#threat_intel_indicator_category}

---

##### `threatIntelIndicatorLastObservedAt`<sup>Optional</sup> <a name="threatIntelIndicatorLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt> getThreatIntelIndicatorLastObservedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>>

threat_intel_indicator_last_observed_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_last_observed_at | SecurityhubInsight#threat_intel_indicator_last_observed_at}

---

##### `threatIntelIndicatorSource`<sup>Optional</sup> <a name="threatIntelIndicatorSource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorSource> getThreatIntelIndicatorSource();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>>

threat_intel_indicator_source block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_source | SecurityhubInsight#threat_intel_indicator_source}

---

##### `threatIntelIndicatorSourceUrl`<sup>Optional</sup> <a name="threatIntelIndicatorSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl> getThreatIntelIndicatorSourceUrl();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>>

threat_intel_indicator_source_url block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_source_url | SecurityhubInsight#threat_intel_indicator_source_url}

---

##### `threatIntelIndicatorType`<sup>Optional</sup> <a name="threatIntelIndicatorType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorType> getThreatIntelIndicatorType();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>>

threat_intel_indicator_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_type | SecurityhubInsight#threat_intel_indicator_type}

---

##### `threatIntelIndicatorValue`<sup>Optional</sup> <a name="threatIntelIndicatorValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorValue> getThreatIntelIndicatorValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>>

threat_intel_indicator_value block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_value | SecurityhubInsight#threat_intel_indicator_value}

---

##### `title`<sup>Optional</sup> <a name="title" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.title"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersTitle> getTitle();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>>

title block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#title | SecurityhubInsight#title}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.type"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersType> getType();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>>

type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#type | SecurityhubInsight#type}

---

##### `updatedAt`<sup>Optional</sup> <a name="updatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.updatedAt"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersUpdatedAt> getUpdatedAt();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>>

updated_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#updated_at | SecurityhubInsight#updated_at}

---

##### `userDefinedValues`<sup>Optional</sup> <a name="userDefinedValues" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.userDefinedValues"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersUserDefinedValues> getUserDefinedValues();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>>

user_defined_values block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#user_defined_values | SecurityhubInsight#user_defined_values}

---

##### `verificationState`<sup>Optional</sup> <a name="verificationState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.verificationState"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersVerificationState> getVerificationState();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>>

verification_state block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#verification_state | SecurityhubInsight#verification_state}

---

##### `workflowStatus`<sup>Optional</sup> <a name="workflowStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersWorkflowStatus> getWorkflowStatus();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>>

workflow_status block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#workflow_status | SecurityhubInsight#workflow_status}

---

### SecurityhubInsightFiltersAwsAccountId <a name="SecurityhubInsightFiltersAwsAccountId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersAwsAccountId;

SecurityhubInsightFiltersAwsAccountId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersAwsAccountName <a name="SecurityhubInsightFiltersAwsAccountName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersAwsAccountName;

SecurityhubInsightFiltersAwsAccountName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersCompanyName <a name="SecurityhubInsightFiltersCompanyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersCompanyName;

SecurityhubInsightFiltersCompanyName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceAssociatedStandardsId <a name="SecurityhubInsightFiltersComplianceAssociatedStandardsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersComplianceAssociatedStandardsId;

SecurityhubInsightFiltersComplianceAssociatedStandardsId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceSecurityControlId <a name="SecurityhubInsightFiltersComplianceSecurityControlId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersComplianceSecurityControlId;

SecurityhubInsightFiltersComplianceSecurityControlId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersName <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersComplianceSecurityControlParametersName;

SecurityhubInsightFiltersComplianceSecurityControlParametersName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersValue <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue;

SecurityhubInsightFiltersComplianceSecurityControlParametersValue.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceStatus <a name="SecurityhubInsightFiltersComplianceStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersComplianceStatus;

SecurityhubInsightFiltersComplianceStatus.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersConfidence <a name="SecurityhubInsightFiltersConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersConfidence;

SecurityhubInsightFiltersConfidence.builder()
//  .eq(java.lang.String)
//  .gte(java.lang.String)
//  .lte(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq">eq</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte">gte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte">lte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq"></a>

```java
public java.lang.String getEq();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte"></a>

```java
public java.lang.String getGte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte"></a>

```java
public java.lang.String getLte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersCreatedAt <a name="SecurityhubInsightFiltersCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersCreatedAt;

SecurityhubInsightFiltersCreatedAt.builder()
//  .dateRange(SecurityhubInsightFiltersCreatedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersCreatedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersCreatedAtDateRange <a name="SecurityhubInsightFiltersCreatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersCreatedAtDateRange;

SecurityhubInsightFiltersCreatedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersCriticality <a name="SecurityhubInsightFiltersCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersCriticality;

SecurityhubInsightFiltersCriticality.builder()
//  .eq(java.lang.String)
//  .gte(java.lang.String)
//  .lte(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq">eq</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte">gte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte">lte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq"></a>

```java
public java.lang.String getEq();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte"></a>

```java
public java.lang.String getGte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte"></a>

```java
public java.lang.String getLte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersDescription <a name="SecurityhubInsightFiltersDescription" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersDescription;

SecurityhubInsightFiltersDescription.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsConfidence <a name="SecurityhubInsightFiltersFindingProviderFieldsConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersFindingProviderFieldsConfidence;

SecurityhubInsightFiltersFindingProviderFieldsConfidence.builder()
//  .eq(java.lang.String)
//  .gte(java.lang.String)
//  .lte(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq">eq</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte">gte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte">lte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq"></a>

```java
public java.lang.String getEq();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte"></a>

```java
public java.lang.String getGte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte"></a>

```java
public java.lang.String getLte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersFindingProviderFieldsCriticality <a name="SecurityhubInsightFiltersFindingProviderFieldsCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersFindingProviderFieldsCriticality;

SecurityhubInsightFiltersFindingProviderFieldsCriticality.builder()
//  .eq(java.lang.String)
//  .gte(java.lang.String)
//  .lte(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq">eq</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte">gte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte">lte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq"></a>

```java
public java.lang.String getEq();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte"></a>

```java
public java.lang.String getGte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte"></a>

```java
public java.lang.String getLte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId;

SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn;

SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel;

SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal;

SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsTypes <a name="SecurityhubInsightFiltersFindingProviderFieldsTypes" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersFindingProviderFieldsTypes;

SecurityhubInsightFiltersFindingProviderFieldsTypes.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFirstObservedAt <a name="SecurityhubInsightFiltersFirstObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersFirstObservedAt;

SecurityhubInsightFiltersFirstObservedAt.builder()
//  .dateRange(SecurityhubInsightFiltersFirstObservedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersFirstObservedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersFirstObservedAtDateRange <a name="SecurityhubInsightFiltersFirstObservedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersFirstObservedAtDateRange;

SecurityhubInsightFiltersFirstObservedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersGeneratorId <a name="SecurityhubInsightFiltersGeneratorId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersGeneratorId;

SecurityhubInsightFiltersGeneratorId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersId <a name="SecurityhubInsightFiltersId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersId;

SecurityhubInsightFiltersId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersKeyword <a name="SecurityhubInsightFiltersKeyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersKeyword;

SecurityhubInsightFiltersKeyword.builder()
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersLastObservedAt <a name="SecurityhubInsightFiltersLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersLastObservedAt;

SecurityhubInsightFiltersLastObservedAt.builder()
//  .dateRange(SecurityhubInsightFiltersLastObservedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersLastObservedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersLastObservedAtDateRange <a name="SecurityhubInsightFiltersLastObservedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersLastObservedAtDateRange;

SecurityhubInsightFiltersLastObservedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersMalwareName <a name="SecurityhubInsightFiltersMalwareName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersMalwareName;

SecurityhubInsightFiltersMalwareName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersMalwarePath <a name="SecurityhubInsightFiltersMalwarePath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersMalwarePath;

SecurityhubInsightFiltersMalwarePath.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersMalwareState <a name="SecurityhubInsightFiltersMalwareState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersMalwareState;

SecurityhubInsightFiltersMalwareState.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersMalwareType <a name="SecurityhubInsightFiltersMalwareType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersMalwareType;

SecurityhubInsightFiltersMalwareType.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkDestinationDomain <a name="SecurityhubInsightFiltersNetworkDestinationDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkDestinationDomain;

SecurityhubInsightFiltersNetworkDestinationDomain.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkDestinationIpv4 <a name="SecurityhubInsightFiltersNetworkDestinationIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkDestinationIpv4;

SecurityhubInsightFiltersNetworkDestinationIpv4.builder()
    .cidr(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4.property.cidr">cidr</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4.property.cidr"></a>

```java
public java.lang.String getCidr();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersNetworkDestinationIpv6 <a name="SecurityhubInsightFiltersNetworkDestinationIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkDestinationIpv6;

SecurityhubInsightFiltersNetworkDestinationIpv6.builder()
    .cidr(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6.property.cidr">cidr</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6.property.cidr"></a>

```java
public java.lang.String getCidr();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersNetworkDestinationPort <a name="SecurityhubInsightFiltersNetworkDestinationPort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkDestinationPort;

SecurityhubInsightFiltersNetworkDestinationPort.builder()
//  .eq(java.lang.String)
//  .gte(java.lang.String)
//  .lte(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq">eq</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte">gte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte">lte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq"></a>

```java
public java.lang.String getEq();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte"></a>

```java
public java.lang.String getGte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte"></a>

```java
public java.lang.String getLte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersNetworkDirection <a name="SecurityhubInsightFiltersNetworkDirection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkDirection;

SecurityhubInsightFiltersNetworkDirection.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkProtocol <a name="SecurityhubInsightFiltersNetworkProtocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkProtocol;

SecurityhubInsightFiltersNetworkProtocol.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkSourceDomain <a name="SecurityhubInsightFiltersNetworkSourceDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkSourceDomain;

SecurityhubInsightFiltersNetworkSourceDomain.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkSourceIpv4 <a name="SecurityhubInsightFiltersNetworkSourceIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkSourceIpv4;

SecurityhubInsightFiltersNetworkSourceIpv4.builder()
    .cidr(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4.property.cidr">cidr</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4.property.cidr"></a>

```java
public java.lang.String getCidr();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersNetworkSourceIpv6 <a name="SecurityhubInsightFiltersNetworkSourceIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkSourceIpv6;

SecurityhubInsightFiltersNetworkSourceIpv6.builder()
    .cidr(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6.property.cidr">cidr</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6.property.cidr"></a>

```java
public java.lang.String getCidr();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersNetworkSourceMac <a name="SecurityhubInsightFiltersNetworkSourceMac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkSourceMac;

SecurityhubInsightFiltersNetworkSourceMac.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkSourcePort <a name="SecurityhubInsightFiltersNetworkSourcePort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkSourcePort;

SecurityhubInsightFiltersNetworkSourcePort.builder()
//  .eq(java.lang.String)
//  .gte(java.lang.String)
//  .lte(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq">eq</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte">gte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte">lte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq"></a>

```java
public java.lang.String getEq();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte"></a>

```java
public java.lang.String getGte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte"></a>

```java
public java.lang.String getLte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersNoteText <a name="SecurityhubInsightFiltersNoteText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNoteText;

SecurityhubInsightFiltersNoteText.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNoteUpdatedAt <a name="SecurityhubInsightFiltersNoteUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNoteUpdatedAt;

SecurityhubInsightFiltersNoteUpdatedAt.builder()
//  .dateRange(SecurityhubInsightFiltersNoteUpdatedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersNoteUpdatedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersNoteUpdatedAtDateRange <a name="SecurityhubInsightFiltersNoteUpdatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNoteUpdatedAtDateRange;

SecurityhubInsightFiltersNoteUpdatedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNoteUpdatedBy <a name="SecurityhubInsightFiltersNoteUpdatedBy" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNoteUpdatedBy;

SecurityhubInsightFiltersNoteUpdatedBy.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProcessLaunchedAt <a name="SecurityhubInsightFiltersProcessLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProcessLaunchedAt;

SecurityhubInsightFiltersProcessLaunchedAt.builder()
//  .dateRange(SecurityhubInsightFiltersProcessLaunchedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersProcessLaunchedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersProcessLaunchedAtDateRange <a name="SecurityhubInsightFiltersProcessLaunchedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProcessLaunchedAtDateRange;

SecurityhubInsightFiltersProcessLaunchedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProcessName <a name="SecurityhubInsightFiltersProcessName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProcessName;

SecurityhubInsightFiltersProcessName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProcessParentPid <a name="SecurityhubInsightFiltersProcessParentPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProcessParentPid;

SecurityhubInsightFiltersProcessParentPid.builder()
//  .eq(java.lang.String)
//  .gte(java.lang.String)
//  .lte(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq">eq</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte">gte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte">lte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq"></a>

```java
public java.lang.String getEq();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte"></a>

```java
public java.lang.String getGte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte"></a>

```java
public java.lang.String getLte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersProcessPath <a name="SecurityhubInsightFiltersProcessPath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProcessPath;

SecurityhubInsightFiltersProcessPath.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProcessPid <a name="SecurityhubInsightFiltersProcessPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProcessPid;

SecurityhubInsightFiltersProcessPid.builder()
//  .eq(java.lang.String)
//  .gte(java.lang.String)
//  .lte(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq">eq</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte">gte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte">lte</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq"></a>

```java
public java.lang.String getEq();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte"></a>

```java
public java.lang.String getGte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte"></a>

```java
public java.lang.String getLte();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersProcessTerminatedAt <a name="SecurityhubInsightFiltersProcessTerminatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProcessTerminatedAt;

SecurityhubInsightFiltersProcessTerminatedAt.builder()
//  .dateRange(SecurityhubInsightFiltersProcessTerminatedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersProcessTerminatedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersProcessTerminatedAtDateRange <a name="SecurityhubInsightFiltersProcessTerminatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProcessTerminatedAtDateRange;

SecurityhubInsightFiltersProcessTerminatedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProductArn <a name="SecurityhubInsightFiltersProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProductArn;

SecurityhubInsightFiltersProductArn.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProductFields <a name="SecurityhubInsightFiltersProductFields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProductFields;

SecurityhubInsightFiltersProductFields.builder()
    .comparison(java.lang.String)
    .key(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key \| SecurityhubInsight#key}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProductName <a name="SecurityhubInsightFiltersProductName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersProductName;

SecurityhubInsightFiltersProductName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersRecommendationText <a name="SecurityhubInsightFiltersRecommendationText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersRecommendationText;

SecurityhubInsightFiltersRecommendationText.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersRecordState <a name="SecurityhubInsightFiltersRecordState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersRecordState;

SecurityhubInsightFiltersRecordState.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersRelatedFindingsId <a name="SecurityhubInsightFiltersRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersRelatedFindingsId;

SecurityhubInsightFiltersRelatedFindingsId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersRelatedFindingsProductArn <a name="SecurityhubInsightFiltersRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersRelatedFindingsProductArn;

SecurityhubInsightFiltersRelatedFindingsProductArn.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn;

SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceImageId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId;

SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses;

SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses.builder()
    .cidr(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses.property.cidr">cidr</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses.property.cidr"></a>

```java
public java.lang.String getCidr();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses;

SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses.builder()
    .cidr(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses.property.cidr">cidr</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses.property.cidr"></a>

```java
public java.lang.String getCidr();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName;

SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt;

SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.builder()
//  .dateRange(SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange;

SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId;

SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceType <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceType;

SecurityhubInsightFiltersResourceAwsEc2InstanceType.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId;

SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt;

SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.builder()
//  .dateRange(SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange;

SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus;

SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName;

SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerId <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId;

SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerName <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName;

SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceContainerImageId <a name="SecurityhubInsightFiltersResourceContainerImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceContainerImageId;

SecurityhubInsightFiltersResourceContainerImageId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceContainerImageName <a name="SecurityhubInsightFiltersResourceContainerImageName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceContainerImageName;

SecurityhubInsightFiltersResourceContainerImageName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceContainerLaunchedAt <a name="SecurityhubInsightFiltersResourceContainerLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceContainerLaunchedAt;

SecurityhubInsightFiltersResourceContainerLaunchedAt.builder()
//  .dateRange(SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange;

SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceContainerName <a name="SecurityhubInsightFiltersResourceContainerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceContainerName;

SecurityhubInsightFiltersResourceContainerName.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceDetailsOther <a name="SecurityhubInsightFiltersResourceDetailsOther" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceDetailsOther;

SecurityhubInsightFiltersResourceDetailsOther.builder()
    .comparison(java.lang.String)
    .key(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key \| SecurityhubInsight#key}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceId <a name="SecurityhubInsightFiltersResourceId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceId;

SecurityhubInsightFiltersResourceId.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourcePartition <a name="SecurityhubInsightFiltersResourcePartition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourcePartition;

SecurityhubInsightFiltersResourcePartition.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceRegion <a name="SecurityhubInsightFiltersResourceRegion" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceRegion;

SecurityhubInsightFiltersResourceRegion.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceTags <a name="SecurityhubInsightFiltersResourceTags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceTags;

SecurityhubInsightFiltersResourceTags.builder()
    .comparison(java.lang.String)
    .key(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key \| SecurityhubInsight#key}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceType <a name="SecurityhubInsightFiltersResourceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceType;

SecurityhubInsightFiltersResourceType.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersSeverityLabel <a name="SecurityhubInsightFiltersSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersSeverityLabel;

SecurityhubInsightFiltersSeverityLabel.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersSourceUrl <a name="SecurityhubInsightFiltersSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersSourceUrl;

SecurityhubInsightFiltersSourceUrl.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorCategory <a name="SecurityhubInsightFiltersThreatIntelIndicatorCategory" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersThreatIntelIndicatorCategory;

SecurityhubInsightFiltersThreatIntelIndicatorCategory.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt;

SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.builder()
//  .dateRange(SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange;

SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorSource <a name="SecurityhubInsightFiltersThreatIntelIndicatorSource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersThreatIntelIndicatorSource;

SecurityhubInsightFiltersThreatIntelIndicatorSource.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl <a name="SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl;

SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorType <a name="SecurityhubInsightFiltersThreatIntelIndicatorType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersThreatIntelIndicatorType;

SecurityhubInsightFiltersThreatIntelIndicatorType.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorValue <a name="SecurityhubInsightFiltersThreatIntelIndicatorValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersThreatIntelIndicatorValue;

SecurityhubInsightFiltersThreatIntelIndicatorValue.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersTitle <a name="SecurityhubInsightFiltersTitle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersTitle;

SecurityhubInsightFiltersTitle.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersType <a name="SecurityhubInsightFiltersType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersType;

SecurityhubInsightFiltersType.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersUpdatedAt <a name="SecurityhubInsightFiltersUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersUpdatedAt;

SecurityhubInsightFiltersUpdatedAt.builder()
//  .dateRange(SecurityhubInsightFiltersUpdatedAtDateRange)
//  .end(java.lang.String)
//  .start(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end">end</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start">start</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange"></a>

```java
public SecurityhubInsightFiltersUpdatedAtDateRange getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersUpdatedAtDateRange <a name="SecurityhubInsightFiltersUpdatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersUpdatedAtDateRange;

SecurityhubInsightFiltersUpdatedAtDateRange.builder()
    .unit(java.lang.String)
    .value(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value">value</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersUserDefinedValues <a name="SecurityhubInsightFiltersUserDefinedValues" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersUserDefinedValues;

SecurityhubInsightFiltersUserDefinedValues.builder()
    .comparison(java.lang.String)
    .key(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key \| SecurityhubInsight#key}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersVerificationState <a name="SecurityhubInsightFiltersVerificationState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersVerificationState;

SecurityhubInsightFiltersVerificationState.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersWorkflowStatus <a name="SecurityhubInsightFiltersWorkflowStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersWorkflowStatus;

SecurityhubInsightFiltersWorkflowStatus.builder()
    .comparison(java.lang.String)
    .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison">comparison</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### SecurityhubInsightFiltersConfidenceList <a name="SecurityhubInsightFiltersConfidenceList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersConfidenceList;

new SecurityhubInsightFiltersConfidenceList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get"></a>

```java
public SecurityhubInsightFiltersConfidenceOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersConfidence> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>>

---


### SecurityhubInsightFiltersConfidenceOutputReference <a name="SecurityhubInsightFiltersConfidenceOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersConfidenceOutputReference;

new SecurityhubInsightFiltersConfidenceOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq">resetEq</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte">resetGte</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte">resetLte</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEq` <a name="resetEq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq"></a>

```java
public void resetEq()
```

##### `resetGte` <a name="resetGte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte"></a>

```java
public void resetGte()
```

##### `resetLte` <a name="resetLte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte"></a>

```java
public void resetLte()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput">eqInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput">gteInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput">lteInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq">eq</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte">gte</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte">lte</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `eqInput`<sup>Optional</sup> <a name="eqInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput"></a>

```java
public java.lang.String getEqInput();
```

- *Type:* java.lang.String

---

##### `gteInput`<sup>Optional</sup> <a name="gteInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput"></a>

```java
public java.lang.String getGteInput();
```

- *Type:* java.lang.String

---

##### `lteInput`<sup>Optional</sup> <a name="lteInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput"></a>

```java
public java.lang.String getLteInput();
```

- *Type:* java.lang.String

---

##### `eq`<sup>Required</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq"></a>

```java
public java.lang.String getEq();
```

- *Type:* java.lang.String

---

##### `gte`<sup>Required</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte"></a>

```java
public java.lang.String getGte();
```

- *Type:* java.lang.String

---

##### `lte`<sup>Required</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte"></a>

```java
public java.lang.String getLte();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue"></a>

```java
public IResolvable|SecurityhubInsightFiltersConfidence getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>

---


### SecurityhubInsightFiltersCreatedAtDateRangeOutputReference <a name="SecurityhubInsightFiltersCreatedAtDateRangeOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference;

new SecurityhubInsightFiltersCreatedAtDateRangeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput">unitInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit">unit</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value">value</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `unitInput`<sup>Optional</sup> <a name="unitInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput"></a>

```java
public java.lang.String getUnitInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput"></a>

```java
public java.lang.Number getValueInput();
```

- *Type:* java.lang.Number

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value"></a>

```java
public java.lang.Number getValue();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue"></a>

```java
public SecurityhubInsightFiltersCreatedAtDateRange getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---


### SecurityhubInsightFiltersCreatedAtList <a name="SecurityhubInsightFiltersCreatedAtList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersCreatedAtList;

new SecurityhubInsightFiltersCreatedAtList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get"></a>

```java
public SecurityhubInsightFiltersCreatedAtOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersCreatedAt> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>>

---


### SecurityhubInsightFiltersCreatedAtOutputReference <a name="SecurityhubInsightFiltersCreatedAtOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersCreatedAtOutputReference;

new SecurityhubInsightFiltersCreatedAtOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange">putDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange">resetDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd">resetEnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart">resetStart</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDateRange` <a name="putDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange"></a>

```java
public void putDateRange(SecurityhubInsightFiltersCreatedAtDateRange value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---

##### `resetDateRange` <a name="resetDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange"></a>

```java
public void resetDateRange()
```

##### `resetEnd` <a name="resetEnd" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd"></a>

```java
public void resetEnd()
```

##### `resetStart` <a name="resetStart" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart"></a>

```java
public void resetStart()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput">dateRangeInput</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput">endInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput">startInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end">end</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start">start</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `dateRange`<sup>Required</sup> <a name="dateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange"></a>

```java
public SecurityhubInsightFiltersCreatedAtDateRangeOutputReference getDateRange();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a>

---

##### `dateRangeInput`<sup>Optional</sup> <a name="dateRangeInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput"></a>

```java
public SecurityhubInsightFiltersCreatedAtDateRange getDateRangeInput();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---

##### `endInput`<sup>Optional</sup> <a name="endInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput"></a>

```java
public java.lang.String getEndInput();
```

- *Type:* java.lang.String

---

##### `startInput`<sup>Optional</sup> <a name="startInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput"></a>

```java
public java.lang.String getStartInput();
```

- *Type:* java.lang.String

---

##### `end`<sup>Required</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end"></a>

```java
public java.lang.String getEnd();
```

- *Type:* java.lang.String

---

##### `start`<sup>Required</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start"></a>

```java
public java.lang.String getStart();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue"></a>

```java
public IResolvable|SecurityhubInsightFiltersCreatedAt getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>

---


### SecurityhubInsightFiltersIdList <a name="SecurityhubInsightFiltersIdList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersIdList;

new SecurityhubInsightFiltersIdList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.get"></a>

```java
public SecurityhubInsightFiltersIdOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersId> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>>

---


### SecurityhubInsightFiltersIdOutputReference <a name="SecurityhubInsightFiltersIdOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersIdOutputReference;

new SecurityhubInsightFiltersIdOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput">comparisonInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison">comparison</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `comparisonInput`<sup>Optional</sup> <a name="comparisonInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput"></a>

```java
public java.lang.String getComparisonInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue"></a>

```java
public IResolvable|SecurityhubInsightFiltersId getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>

---


### SecurityhubInsightFiltersKeywordList <a name="SecurityhubInsightFiltersKeywordList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersKeywordList;

new SecurityhubInsightFiltersKeywordList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.get"></a>

```java
public SecurityhubInsightFiltersKeywordOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersKeyword> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>>

---


### SecurityhubInsightFiltersKeywordOutputReference <a name="SecurityhubInsightFiltersKeywordOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersKeywordOutputReference;

new SecurityhubInsightFiltersKeywordOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue"></a>

```java
public IResolvable|SecurityhubInsightFiltersKeyword getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>

---


### SecurityhubInsightFiltersNetworkSourceIpv4List <a name="SecurityhubInsightFiltersNetworkSourceIpv4List" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkSourceIpv4List;

new SecurityhubInsightFiltersNetworkSourceIpv4List(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.get"></a>

```java
public SecurityhubInsightFiltersNetworkSourceIpv4OutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.internalValue"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceIpv4> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>>

---


### SecurityhubInsightFiltersNetworkSourceIpv4OutputReference <a name="SecurityhubInsightFiltersNetworkSourceIpv4OutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference;

new SecurityhubInsightFiltersNetworkSourceIpv4OutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.cidrInput">cidrInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.cidr">cidr</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `cidrInput`<sup>Optional</sup> <a name="cidrInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.cidrInput"></a>

```java
public java.lang.String getCidrInput();
```

- *Type:* java.lang.String

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.cidr"></a>

```java
public java.lang.String getCidr();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.internalValue"></a>

```java
public IResolvable|SecurityhubInsightFiltersNetworkSourceIpv4 getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>

---


### SecurityhubInsightFiltersOutputReference <a name="SecurityhubInsightFiltersOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersOutputReference;

new SecurityhubInsightFiltersOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId">putAwsAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName">putAwsAccountName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName">putCompanyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId">putComplianceAssociatedStandardsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId">putComplianceSecurityControlId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName">putComplianceSecurityControlParametersName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue">putComplianceSecurityControlParametersValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus">putComplianceStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence">putConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt">putCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality">putCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription">putDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence">putFindingProviderFieldsConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality">putFindingProviderFieldsCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId">putFindingProviderFieldsRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn">putFindingProviderFieldsRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel">putFindingProviderFieldsSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal">putFindingProviderFieldsSeverityOriginal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes">putFindingProviderFieldsTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt">putFirstObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId">putGeneratorId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId">putId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword">putKeyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt">putLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName">putMalwareName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath">putMalwarePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState">putMalwareState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType">putMalwareType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain">putNetworkDestinationDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv4">putNetworkDestinationIpv4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv6">putNetworkDestinationIpv6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort">putNetworkDestinationPort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection">putNetworkDirection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol">putNetworkProtocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain">putNetworkSourceDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv4">putNetworkSourceIpv4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv6">putNetworkSourceIpv6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac">putNetworkSourceMac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort">putNetworkSourcePort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText">putNoteText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt">putNoteUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy">putNoteUpdatedBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt">putProcessLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName">putProcessName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid">putProcessParentPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath">putProcessPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid">putProcessPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt">putProcessTerminatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn">putProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields">putProductFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName">putProductName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText">putRecommendationText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState">putRecordState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId">putRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn">putRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn">putResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId">putResourceAwsEc2InstanceImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv4Addresses">putResourceAwsEc2InstanceIpv4Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv6Addresses">putResourceAwsEc2InstanceIpv6Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName">putResourceAwsEc2InstanceKeyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt">putResourceAwsEc2InstanceLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId">putResourceAwsEc2InstanceSubnetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType">putResourceAwsEc2InstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId">putResourceAwsEc2InstanceVpcId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt">putResourceAwsIamAccessKeyCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus">putResourceAwsIamAccessKeyStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName">putResourceAwsIamAccessKeyUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId">putResourceAwsS3BucketOwnerId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName">putResourceAwsS3BucketOwnerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId">putResourceContainerImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName">putResourceContainerImageName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt">putResourceContainerLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName">putResourceContainerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther">putResourceDetailsOther</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId">putResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition">putResourcePartition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion">putResourceRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags">putResourceTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType">putResourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel">putSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl">putSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory">putThreatIntelIndicatorCategory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt">putThreatIntelIndicatorLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource">putThreatIntelIndicatorSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl">putThreatIntelIndicatorSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType">putThreatIntelIndicatorType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue">putThreatIntelIndicatorValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle">putTitle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType">putType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt">putUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedValues">putUserDefinedValues</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState">putVerificationState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus">putWorkflowStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId">resetAwsAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName">resetAwsAccountName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName">resetCompanyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId">resetComplianceAssociatedStandardsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId">resetComplianceSecurityControlId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName">resetComplianceSecurityControlParametersName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue">resetComplianceSecurityControlParametersValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus">resetComplianceStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence">resetConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt">resetCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality">resetCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence">resetFindingProviderFieldsConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality">resetFindingProviderFieldsCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId">resetFindingProviderFieldsRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn">resetFindingProviderFieldsRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel">resetFindingProviderFieldsSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal">resetFindingProviderFieldsSeverityOriginal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes">resetFindingProviderFieldsTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt">resetFirstObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId">resetGeneratorId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId">resetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword">resetKeyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt">resetLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName">resetMalwareName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath">resetMalwarePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState">resetMalwareState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType">resetMalwareType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain">resetNetworkDestinationDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpv4">resetNetworkDestinationIpv4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpv6">resetNetworkDestinationIpv6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort">resetNetworkDestinationPort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection">resetNetworkDirection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol">resetNetworkProtocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain">resetNetworkSourceDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpv4">resetNetworkSourceIpv4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpv6">resetNetworkSourceIpv6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac">resetNetworkSourceMac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort">resetNetworkSourcePort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText">resetNoteText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt">resetNoteUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy">resetNoteUpdatedBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt">resetProcessLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName">resetProcessName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid">resetProcessParentPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath">resetProcessPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid">resetProcessPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt">resetProcessTerminatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn">resetProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields">resetProductFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName">resetProductName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText">resetRecommendationText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState">resetRecordState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId">resetRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn">resetRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn">resetResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId">resetResourceAwsEc2InstanceImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpv4Addresses">resetResourceAwsEc2InstanceIpv4Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpv6Addresses">resetResourceAwsEc2InstanceIpv6Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName">resetResourceAwsEc2InstanceKeyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt">resetResourceAwsEc2InstanceLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId">resetResourceAwsEc2InstanceSubnetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType">resetResourceAwsEc2InstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId">resetResourceAwsEc2InstanceVpcId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt">resetResourceAwsIamAccessKeyCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus">resetResourceAwsIamAccessKeyStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName">resetResourceAwsIamAccessKeyUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId">resetResourceAwsS3BucketOwnerId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName">resetResourceAwsS3BucketOwnerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId">resetResourceContainerImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName">resetResourceContainerImageName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt">resetResourceContainerLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName">resetResourceContainerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther">resetResourceDetailsOther</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId">resetResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition">resetResourcePartition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion">resetResourceRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags">resetResourceTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType">resetResourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel">resetSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl">resetSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory">resetThreatIntelIndicatorCategory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt">resetThreatIntelIndicatorLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource">resetThreatIntelIndicatorSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl">resetThreatIntelIndicatorSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType">resetThreatIntelIndicatorType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue">resetThreatIntelIndicatorValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle">resetTitle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType">resetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt">resetUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedValues">resetUserDefinedValues</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState">resetVerificationState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus">resetWorkflowStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAwsAccountId` <a name="putAwsAccountId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId"></a>

```java
public void putAwsAccountId(IResolvable|java.util.List<SecurityhubInsightFiltersAwsAccountId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>>

---

##### `putAwsAccountName` <a name="putAwsAccountName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName"></a>

```java
public void putAwsAccountName(IResolvable|java.util.List<SecurityhubInsightFiltersAwsAccountName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>>

---

##### `putCompanyName` <a name="putCompanyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName"></a>

```java
public void putCompanyName(IResolvable|java.util.List<SecurityhubInsightFiltersCompanyName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>>

---

##### `putComplianceAssociatedStandardsId` <a name="putComplianceAssociatedStandardsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId"></a>

```java
public void putComplianceAssociatedStandardsId(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceAssociatedStandardsId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>>

---

##### `putComplianceSecurityControlId` <a name="putComplianceSecurityControlId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId"></a>

```java
public void putComplianceSecurityControlId(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>>

---

##### `putComplianceSecurityControlParametersName` <a name="putComplianceSecurityControlParametersName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName"></a>

```java
public void putComplianceSecurityControlParametersName(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlParametersName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>>

---

##### `putComplianceSecurityControlParametersValue` <a name="putComplianceSecurityControlParametersValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue"></a>

```java
public void putComplianceSecurityControlParametersValue(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlParametersValue> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>>

---

##### `putComplianceStatus` <a name="putComplianceStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus"></a>

```java
public void putComplianceStatus(IResolvable|java.util.List<SecurityhubInsightFiltersComplianceStatus> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>>

---

##### `putConfidence` <a name="putConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence"></a>

```java
public void putConfidence(IResolvable|java.util.List<SecurityhubInsightFiltersConfidence> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>>

---

##### `putCreatedAt` <a name="putCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt"></a>

```java
public void putCreatedAt(IResolvable|java.util.List<SecurityhubInsightFiltersCreatedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>>

---

##### `putCriticality` <a name="putCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality"></a>

```java
public void putCriticality(IResolvable|java.util.List<SecurityhubInsightFiltersCriticality> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>>

---

##### `putDescription` <a name="putDescription" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription"></a>

```java
public void putDescription(IResolvable|java.util.List<SecurityhubInsightFiltersDescription> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>>

---

##### `putFindingProviderFieldsConfidence` <a name="putFindingProviderFieldsConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence"></a>

```java
public void putFindingProviderFieldsConfidence(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsConfidence> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>>

---

##### `putFindingProviderFieldsCriticality` <a name="putFindingProviderFieldsCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality"></a>

```java
public void putFindingProviderFieldsCriticality(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsCriticality> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>>

---

##### `putFindingProviderFieldsRelatedFindingsId` <a name="putFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId"></a>

```java
public void putFindingProviderFieldsRelatedFindingsId(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>>

---

##### `putFindingProviderFieldsRelatedFindingsProductArn` <a name="putFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn"></a>

```java
public void putFindingProviderFieldsRelatedFindingsProductArn(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>>

---

##### `putFindingProviderFieldsSeverityLabel` <a name="putFindingProviderFieldsSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel"></a>

```java
public void putFindingProviderFieldsSeverityLabel(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>>

---

##### `putFindingProviderFieldsSeverityOriginal` <a name="putFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal"></a>

```java
public void putFindingProviderFieldsSeverityOriginal(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>>

---

##### `putFindingProviderFieldsTypes` <a name="putFindingProviderFieldsTypes" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes"></a>

```java
public void putFindingProviderFieldsTypes(IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsTypes> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>>

---

##### `putFirstObservedAt` <a name="putFirstObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt"></a>

```java
public void putFirstObservedAt(IResolvable|java.util.List<SecurityhubInsightFiltersFirstObservedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>>

---

##### `putGeneratorId` <a name="putGeneratorId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId"></a>

```java
public void putGeneratorId(IResolvable|java.util.List<SecurityhubInsightFiltersGeneratorId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>>

---

##### `putId` <a name="putId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId"></a>

```java
public void putId(IResolvable|java.util.List<SecurityhubInsightFiltersId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>>

---

##### `putKeyword` <a name="putKeyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword"></a>

```java
public void putKeyword(IResolvable|java.util.List<SecurityhubInsightFiltersKeyword> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>>

---

##### `putLastObservedAt` <a name="putLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt"></a>

```java
public void putLastObservedAt(IResolvable|java.util.List<SecurityhubInsightFiltersLastObservedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>>

---

##### `putMalwareName` <a name="putMalwareName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName"></a>

```java
public void putMalwareName(IResolvable|java.util.List<SecurityhubInsightFiltersMalwareName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>>

---

##### `putMalwarePath` <a name="putMalwarePath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath"></a>

```java
public void putMalwarePath(IResolvable|java.util.List<SecurityhubInsightFiltersMalwarePath> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>>

---

##### `putMalwareState` <a name="putMalwareState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState"></a>

```java
public void putMalwareState(IResolvable|java.util.List<SecurityhubInsightFiltersMalwareState> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>>

---

##### `putMalwareType` <a name="putMalwareType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType"></a>

```java
public void putMalwareType(IResolvable|java.util.List<SecurityhubInsightFiltersMalwareType> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>>

---

##### `putNetworkDestinationDomain` <a name="putNetworkDestinationDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain"></a>

```java
public void putNetworkDestinationDomain(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationDomain> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>>

---

##### `putNetworkDestinationIpv4` <a name="putNetworkDestinationIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv4"></a>

```java
public void putNetworkDestinationIpv4(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationIpv4> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv4.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>>

---

##### `putNetworkDestinationIpv6` <a name="putNetworkDestinationIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv6"></a>

```java
public void putNetworkDestinationIpv6(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationIpv6> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv6.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>>

---

##### `putNetworkDestinationPort` <a name="putNetworkDestinationPort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort"></a>

```java
public void putNetworkDestinationPort(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationPort> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>>

---

##### `putNetworkDirection` <a name="putNetworkDirection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection"></a>

```java
public void putNetworkDirection(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDirection> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>>

---

##### `putNetworkProtocol` <a name="putNetworkProtocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol"></a>

```java
public void putNetworkProtocol(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkProtocol> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>>

---

##### `putNetworkSourceDomain` <a name="putNetworkSourceDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain"></a>

```java
public void putNetworkSourceDomain(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceDomain> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>>

---

##### `putNetworkSourceIpv4` <a name="putNetworkSourceIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv4"></a>

```java
public void putNetworkSourceIpv4(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceIpv4> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv4.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>>

---

##### `putNetworkSourceIpv6` <a name="putNetworkSourceIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv6"></a>

```java
public void putNetworkSourceIpv6(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceIpv6> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv6.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>>

---

##### `putNetworkSourceMac` <a name="putNetworkSourceMac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac"></a>

```java
public void putNetworkSourceMac(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceMac> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>>

---

##### `putNetworkSourcePort` <a name="putNetworkSourcePort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort"></a>

```java
public void putNetworkSourcePort(IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourcePort> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>>

---

##### `putNoteText` <a name="putNoteText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText"></a>

```java
public void putNoteText(IResolvable|java.util.List<SecurityhubInsightFiltersNoteText> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>>

---

##### `putNoteUpdatedAt` <a name="putNoteUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt"></a>

```java
public void putNoteUpdatedAt(IResolvable|java.util.List<SecurityhubInsightFiltersNoteUpdatedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>>

---

##### `putNoteUpdatedBy` <a name="putNoteUpdatedBy" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy"></a>

```java
public void putNoteUpdatedBy(IResolvable|java.util.List<SecurityhubInsightFiltersNoteUpdatedBy> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>>

---

##### `putProcessLaunchedAt` <a name="putProcessLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt"></a>

```java
public void putProcessLaunchedAt(IResolvable|java.util.List<SecurityhubInsightFiltersProcessLaunchedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>>

---

##### `putProcessName` <a name="putProcessName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName"></a>

```java
public void putProcessName(IResolvable|java.util.List<SecurityhubInsightFiltersProcessName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>>

---

##### `putProcessParentPid` <a name="putProcessParentPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid"></a>

```java
public void putProcessParentPid(IResolvable|java.util.List<SecurityhubInsightFiltersProcessParentPid> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>>

---

##### `putProcessPath` <a name="putProcessPath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath"></a>

```java
public void putProcessPath(IResolvable|java.util.List<SecurityhubInsightFiltersProcessPath> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>>

---

##### `putProcessPid` <a name="putProcessPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid"></a>

```java
public void putProcessPid(IResolvable|java.util.List<SecurityhubInsightFiltersProcessPid> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>>

---

##### `putProcessTerminatedAt` <a name="putProcessTerminatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt"></a>

```java
public void putProcessTerminatedAt(IResolvable|java.util.List<SecurityhubInsightFiltersProcessTerminatedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>>

---

##### `putProductArn` <a name="putProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn"></a>

```java
public void putProductArn(IResolvable|java.util.List<SecurityhubInsightFiltersProductArn> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>>

---

##### `putProductFields` <a name="putProductFields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields"></a>

```java
public void putProductFields(IResolvable|java.util.List<SecurityhubInsightFiltersProductFields> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>>

---

##### `putProductName` <a name="putProductName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName"></a>

```java
public void putProductName(IResolvable|java.util.List<SecurityhubInsightFiltersProductName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>>

---

##### `putRecommendationText` <a name="putRecommendationText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText"></a>

```java
public void putRecommendationText(IResolvable|java.util.List<SecurityhubInsightFiltersRecommendationText> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>>

---

##### `putRecordState` <a name="putRecordState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState"></a>

```java
public void putRecordState(IResolvable|java.util.List<SecurityhubInsightFiltersRecordState> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>>

---

##### `putRelatedFindingsId` <a name="putRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId"></a>

```java
public void putRelatedFindingsId(IResolvable|java.util.List<SecurityhubInsightFiltersRelatedFindingsId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>>

---

##### `putRelatedFindingsProductArn` <a name="putRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn"></a>

```java
public void putRelatedFindingsProductArn(IResolvable|java.util.List<SecurityhubInsightFiltersRelatedFindingsProductArn> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>>

---

##### `putResourceAwsEc2InstanceIamInstanceProfileArn` <a name="putResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```java
public void putResourceAwsEc2InstanceIamInstanceProfileArn(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>>

---

##### `putResourceAwsEc2InstanceImageId` <a name="putResourceAwsEc2InstanceImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId"></a>

```java
public void putResourceAwsEc2InstanceImageId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceImageId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>>

---

##### `putResourceAwsEc2InstanceIpv4Addresses` <a name="putResourceAwsEc2InstanceIpv4Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv4Addresses"></a>

```java
public void putResourceAwsEc2InstanceIpv4Addresses(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv4Addresses.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>>

---

##### `putResourceAwsEc2InstanceIpv6Addresses` <a name="putResourceAwsEc2InstanceIpv6Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv6Addresses"></a>

```java
public void putResourceAwsEc2InstanceIpv6Addresses(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv6Addresses.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>>

---

##### `putResourceAwsEc2InstanceKeyName` <a name="putResourceAwsEc2InstanceKeyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName"></a>

```java
public void putResourceAwsEc2InstanceKeyName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>>

---

##### `putResourceAwsEc2InstanceLaunchedAt` <a name="putResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt"></a>

```java
public void putResourceAwsEc2InstanceLaunchedAt(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>>

---

##### `putResourceAwsEc2InstanceSubnetId` <a name="putResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId"></a>

```java
public void putResourceAwsEc2InstanceSubnetId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>>

---

##### `putResourceAwsEc2InstanceType` <a name="putResourceAwsEc2InstanceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType"></a>

```java
public void putResourceAwsEc2InstanceType(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceType> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>>

---

##### `putResourceAwsEc2InstanceVpcId` <a name="putResourceAwsEc2InstanceVpcId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId"></a>

```java
public void putResourceAwsEc2InstanceVpcId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>>

---

##### `putResourceAwsIamAccessKeyCreatedAt` <a name="putResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt"></a>

```java
public void putResourceAwsIamAccessKeyCreatedAt(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>>

---

##### `putResourceAwsIamAccessKeyStatus` <a name="putResourceAwsIamAccessKeyStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus"></a>

```java
public void putResourceAwsIamAccessKeyStatus(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>>

---

##### `putResourceAwsIamAccessKeyUserName` <a name="putResourceAwsIamAccessKeyUserName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName"></a>

```java
public void putResourceAwsIamAccessKeyUserName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>>

---

##### `putResourceAwsS3BucketOwnerId` <a name="putResourceAwsS3BucketOwnerId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId"></a>

```java
public void putResourceAwsS3BucketOwnerId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsS3BucketOwnerId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>>

---

##### `putResourceAwsS3BucketOwnerName` <a name="putResourceAwsS3BucketOwnerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName"></a>

```java
public void putResourceAwsS3BucketOwnerName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsS3BucketOwnerName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>>

---

##### `putResourceContainerImageId` <a name="putResourceContainerImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId"></a>

```java
public void putResourceContainerImageId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerImageId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>>

---

##### `putResourceContainerImageName` <a name="putResourceContainerImageName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName"></a>

```java
public void putResourceContainerImageName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerImageName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>>

---

##### `putResourceContainerLaunchedAt` <a name="putResourceContainerLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt"></a>

```java
public void putResourceContainerLaunchedAt(IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerLaunchedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>>

---

##### `putResourceContainerName` <a name="putResourceContainerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName"></a>

```java
public void putResourceContainerName(IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerName> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>>

---

##### `putResourceDetailsOther` <a name="putResourceDetailsOther" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther"></a>

```java
public void putResourceDetailsOther(IResolvable|java.util.List<SecurityhubInsightFiltersResourceDetailsOther> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>>

---

##### `putResourceId` <a name="putResourceId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId"></a>

```java
public void putResourceId(IResolvable|java.util.List<SecurityhubInsightFiltersResourceId> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>>

---

##### `putResourcePartition` <a name="putResourcePartition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition"></a>

```java
public void putResourcePartition(IResolvable|java.util.List<SecurityhubInsightFiltersResourcePartition> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>>

---

##### `putResourceRegion` <a name="putResourceRegion" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion"></a>

```java
public void putResourceRegion(IResolvable|java.util.List<SecurityhubInsightFiltersResourceRegion> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>>

---

##### `putResourceTags` <a name="putResourceTags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags"></a>

```java
public void putResourceTags(IResolvable|java.util.List<SecurityhubInsightFiltersResourceTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>>

---

##### `putResourceType` <a name="putResourceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType"></a>

```java
public void putResourceType(IResolvable|java.util.List<SecurityhubInsightFiltersResourceType> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>>

---

##### `putSeverityLabel` <a name="putSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel"></a>

```java
public void putSeverityLabel(IResolvable|java.util.List<SecurityhubInsightFiltersSeverityLabel> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>>

---

##### `putSourceUrl` <a name="putSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl"></a>

```java
public void putSourceUrl(IResolvable|java.util.List<SecurityhubInsightFiltersSourceUrl> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>>

---

##### `putThreatIntelIndicatorCategory` <a name="putThreatIntelIndicatorCategory" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory"></a>

```java
public void putThreatIntelIndicatorCategory(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorCategory> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>>

---

##### `putThreatIntelIndicatorLastObservedAt` <a name="putThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt"></a>

```java
public void putThreatIntelIndicatorLastObservedAt(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>>

---

##### `putThreatIntelIndicatorSource` <a name="putThreatIntelIndicatorSource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource"></a>

```java
public void putThreatIntelIndicatorSource(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorSource> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>>

---

##### `putThreatIntelIndicatorSourceUrl` <a name="putThreatIntelIndicatorSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl"></a>

```java
public void putThreatIntelIndicatorSourceUrl(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>>

---

##### `putThreatIntelIndicatorType` <a name="putThreatIntelIndicatorType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType"></a>

```java
public void putThreatIntelIndicatorType(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorType> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>>

---

##### `putThreatIntelIndicatorValue` <a name="putThreatIntelIndicatorValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue"></a>

```java
public void putThreatIntelIndicatorValue(IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorValue> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>>

---

##### `putTitle` <a name="putTitle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle"></a>

```java
public void putTitle(IResolvable|java.util.List<SecurityhubInsightFiltersTitle> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>>

---

##### `putType` <a name="putType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType"></a>

```java
public void putType(IResolvable|java.util.List<SecurityhubInsightFiltersType> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>>

---

##### `putUpdatedAt` <a name="putUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt"></a>

```java
public void putUpdatedAt(IResolvable|java.util.List<SecurityhubInsightFiltersUpdatedAt> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>>

---

##### `putUserDefinedValues` <a name="putUserDefinedValues" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedValues"></a>

```java
public void putUserDefinedValues(IResolvable|java.util.List<SecurityhubInsightFiltersUserDefinedValues> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedValues.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>>

---

##### `putVerificationState` <a name="putVerificationState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState"></a>

```java
public void putVerificationState(IResolvable|java.util.List<SecurityhubInsightFiltersVerificationState> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>>

---

##### `putWorkflowStatus` <a name="putWorkflowStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus"></a>

```java
public void putWorkflowStatus(IResolvable|java.util.List<SecurityhubInsightFiltersWorkflowStatus> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>>

---

##### `resetAwsAccountId` <a name="resetAwsAccountId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId"></a>

```java
public void resetAwsAccountId()
```

##### `resetAwsAccountName` <a name="resetAwsAccountName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName"></a>

```java
public void resetAwsAccountName()
```

##### `resetCompanyName` <a name="resetCompanyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName"></a>

```java
public void resetCompanyName()
```

##### `resetComplianceAssociatedStandardsId` <a name="resetComplianceAssociatedStandardsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId"></a>

```java
public void resetComplianceAssociatedStandardsId()
```

##### `resetComplianceSecurityControlId` <a name="resetComplianceSecurityControlId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId"></a>

```java
public void resetComplianceSecurityControlId()
```

##### `resetComplianceSecurityControlParametersName` <a name="resetComplianceSecurityControlParametersName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName"></a>

```java
public void resetComplianceSecurityControlParametersName()
```

##### `resetComplianceSecurityControlParametersValue` <a name="resetComplianceSecurityControlParametersValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue"></a>

```java
public void resetComplianceSecurityControlParametersValue()
```

##### `resetComplianceStatus` <a name="resetComplianceStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus"></a>

```java
public void resetComplianceStatus()
```

##### `resetConfidence` <a name="resetConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence"></a>

```java
public void resetConfidence()
```

##### `resetCreatedAt` <a name="resetCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt"></a>

```java
public void resetCreatedAt()
```

##### `resetCriticality` <a name="resetCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality"></a>

```java
public void resetCriticality()
```

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription"></a>

```java
public void resetDescription()
```

##### `resetFindingProviderFieldsConfidence` <a name="resetFindingProviderFieldsConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence"></a>

```java
public void resetFindingProviderFieldsConfidence()
```

##### `resetFindingProviderFieldsCriticality` <a name="resetFindingProviderFieldsCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality"></a>

```java
public void resetFindingProviderFieldsCriticality()
```

##### `resetFindingProviderFieldsRelatedFindingsId` <a name="resetFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId"></a>

```java
public void resetFindingProviderFieldsRelatedFindingsId()
```

##### `resetFindingProviderFieldsRelatedFindingsProductArn` <a name="resetFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn"></a>

```java
public void resetFindingProviderFieldsRelatedFindingsProductArn()
```

##### `resetFindingProviderFieldsSeverityLabel` <a name="resetFindingProviderFieldsSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel"></a>

```java
public void resetFindingProviderFieldsSeverityLabel()
```

##### `resetFindingProviderFieldsSeverityOriginal` <a name="resetFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal"></a>

```java
public void resetFindingProviderFieldsSeverityOriginal()
```

##### `resetFindingProviderFieldsTypes` <a name="resetFindingProviderFieldsTypes" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes"></a>

```java
public void resetFindingProviderFieldsTypes()
```

##### `resetFirstObservedAt` <a name="resetFirstObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt"></a>

```java
public void resetFirstObservedAt()
```

##### `resetGeneratorId` <a name="resetGeneratorId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId"></a>

```java
public void resetGeneratorId()
```

##### `resetId` <a name="resetId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId"></a>

```java
public void resetId()
```

##### `resetKeyword` <a name="resetKeyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword"></a>

```java
public void resetKeyword()
```

##### `resetLastObservedAt` <a name="resetLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt"></a>

```java
public void resetLastObservedAt()
```

##### `resetMalwareName` <a name="resetMalwareName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName"></a>

```java
public void resetMalwareName()
```

##### `resetMalwarePath` <a name="resetMalwarePath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath"></a>

```java
public void resetMalwarePath()
```

##### `resetMalwareState` <a name="resetMalwareState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState"></a>

```java
public void resetMalwareState()
```

##### `resetMalwareType` <a name="resetMalwareType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType"></a>

```java
public void resetMalwareType()
```

##### `resetNetworkDestinationDomain` <a name="resetNetworkDestinationDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain"></a>

```java
public void resetNetworkDestinationDomain()
```

##### `resetNetworkDestinationIpv4` <a name="resetNetworkDestinationIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpv4"></a>

```java
public void resetNetworkDestinationIpv4()
```

##### `resetNetworkDestinationIpv6` <a name="resetNetworkDestinationIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpv6"></a>

```java
public void resetNetworkDestinationIpv6()
```

##### `resetNetworkDestinationPort` <a name="resetNetworkDestinationPort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort"></a>

```java
public void resetNetworkDestinationPort()
```

##### `resetNetworkDirection` <a name="resetNetworkDirection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection"></a>

```java
public void resetNetworkDirection()
```

##### `resetNetworkProtocol` <a name="resetNetworkProtocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol"></a>

```java
public void resetNetworkProtocol()
```

##### `resetNetworkSourceDomain` <a name="resetNetworkSourceDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain"></a>

```java
public void resetNetworkSourceDomain()
```

##### `resetNetworkSourceIpv4` <a name="resetNetworkSourceIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpv4"></a>

```java
public void resetNetworkSourceIpv4()
```

##### `resetNetworkSourceIpv6` <a name="resetNetworkSourceIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpv6"></a>

```java
public void resetNetworkSourceIpv6()
```

##### `resetNetworkSourceMac` <a name="resetNetworkSourceMac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac"></a>

```java
public void resetNetworkSourceMac()
```

##### `resetNetworkSourcePort` <a name="resetNetworkSourcePort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort"></a>

```java
public void resetNetworkSourcePort()
```

##### `resetNoteText` <a name="resetNoteText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText"></a>

```java
public void resetNoteText()
```

##### `resetNoteUpdatedAt` <a name="resetNoteUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt"></a>

```java
public void resetNoteUpdatedAt()
```

##### `resetNoteUpdatedBy` <a name="resetNoteUpdatedBy" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy"></a>

```java
public void resetNoteUpdatedBy()
```

##### `resetProcessLaunchedAt` <a name="resetProcessLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt"></a>

```java
public void resetProcessLaunchedAt()
```

##### `resetProcessName` <a name="resetProcessName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName"></a>

```java
public void resetProcessName()
```

##### `resetProcessParentPid` <a name="resetProcessParentPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid"></a>

```java
public void resetProcessParentPid()
```

##### `resetProcessPath` <a name="resetProcessPath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath"></a>

```java
public void resetProcessPath()
```

##### `resetProcessPid` <a name="resetProcessPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid"></a>

```java
public void resetProcessPid()
```

##### `resetProcessTerminatedAt` <a name="resetProcessTerminatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt"></a>

```java
public void resetProcessTerminatedAt()
```

##### `resetProductArn` <a name="resetProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn"></a>

```java
public void resetProductArn()
```

##### `resetProductFields` <a name="resetProductFields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields"></a>

```java
public void resetProductFields()
```

##### `resetProductName` <a name="resetProductName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName"></a>

```java
public void resetProductName()
```

##### `resetRecommendationText` <a name="resetRecommendationText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText"></a>

```java
public void resetRecommendationText()
```

##### `resetRecordState` <a name="resetRecordState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState"></a>

```java
public void resetRecordState()
```

##### `resetRelatedFindingsId` <a name="resetRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId"></a>

```java
public void resetRelatedFindingsId()
```

##### `resetRelatedFindingsProductArn` <a name="resetRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn"></a>

```java
public void resetRelatedFindingsProductArn()
```

##### `resetResourceAwsEc2InstanceIamInstanceProfileArn` <a name="resetResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```java
public void resetResourceAwsEc2InstanceIamInstanceProfileArn()
```

##### `resetResourceAwsEc2InstanceImageId` <a name="resetResourceAwsEc2InstanceImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId"></a>

```java
public void resetResourceAwsEc2InstanceImageId()
```

##### `resetResourceAwsEc2InstanceIpv4Addresses` <a name="resetResourceAwsEc2InstanceIpv4Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpv4Addresses"></a>

```java
public void resetResourceAwsEc2InstanceIpv4Addresses()
```

##### `resetResourceAwsEc2InstanceIpv6Addresses` <a name="resetResourceAwsEc2InstanceIpv6Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpv6Addresses"></a>

```java
public void resetResourceAwsEc2InstanceIpv6Addresses()
```

##### `resetResourceAwsEc2InstanceKeyName` <a name="resetResourceAwsEc2InstanceKeyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName"></a>

```java
public void resetResourceAwsEc2InstanceKeyName()
```

##### `resetResourceAwsEc2InstanceLaunchedAt` <a name="resetResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt"></a>

```java
public void resetResourceAwsEc2InstanceLaunchedAt()
```

##### `resetResourceAwsEc2InstanceSubnetId` <a name="resetResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId"></a>

```java
public void resetResourceAwsEc2InstanceSubnetId()
```

##### `resetResourceAwsEc2InstanceType` <a name="resetResourceAwsEc2InstanceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType"></a>

```java
public void resetResourceAwsEc2InstanceType()
```

##### `resetResourceAwsEc2InstanceVpcId` <a name="resetResourceAwsEc2InstanceVpcId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId"></a>

```java
public void resetResourceAwsEc2InstanceVpcId()
```

##### `resetResourceAwsIamAccessKeyCreatedAt` <a name="resetResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt"></a>

```java
public void resetResourceAwsIamAccessKeyCreatedAt()
```

##### `resetResourceAwsIamAccessKeyStatus` <a name="resetResourceAwsIamAccessKeyStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus"></a>

```java
public void resetResourceAwsIamAccessKeyStatus()
```

##### `resetResourceAwsIamAccessKeyUserName` <a name="resetResourceAwsIamAccessKeyUserName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName"></a>

```java
public void resetResourceAwsIamAccessKeyUserName()
```

##### `resetResourceAwsS3BucketOwnerId` <a name="resetResourceAwsS3BucketOwnerId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId"></a>

```java
public void resetResourceAwsS3BucketOwnerId()
```

##### `resetResourceAwsS3BucketOwnerName` <a name="resetResourceAwsS3BucketOwnerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName"></a>

```java
public void resetResourceAwsS3BucketOwnerName()
```

##### `resetResourceContainerImageId` <a name="resetResourceContainerImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId"></a>

```java
public void resetResourceContainerImageId()
```

##### `resetResourceContainerImageName` <a name="resetResourceContainerImageName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName"></a>

```java
public void resetResourceContainerImageName()
```

##### `resetResourceContainerLaunchedAt` <a name="resetResourceContainerLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt"></a>

```java
public void resetResourceContainerLaunchedAt()
```

##### `resetResourceContainerName` <a name="resetResourceContainerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName"></a>

```java
public void resetResourceContainerName()
```

##### `resetResourceDetailsOther` <a name="resetResourceDetailsOther" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther"></a>

```java
public void resetResourceDetailsOther()
```

##### `resetResourceId` <a name="resetResourceId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId"></a>

```java
public void resetResourceId()
```

##### `resetResourcePartition` <a name="resetResourcePartition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition"></a>

```java
public void resetResourcePartition()
```

##### `resetResourceRegion` <a name="resetResourceRegion" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion"></a>

```java
public void resetResourceRegion()
```

##### `resetResourceTags` <a name="resetResourceTags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags"></a>

```java
public void resetResourceTags()
```

##### `resetResourceType` <a name="resetResourceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType"></a>

```java
public void resetResourceType()
```

##### `resetSeverityLabel` <a name="resetSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel"></a>

```java
public void resetSeverityLabel()
```

##### `resetSourceUrl` <a name="resetSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl"></a>

```java
public void resetSourceUrl()
```

##### `resetThreatIntelIndicatorCategory` <a name="resetThreatIntelIndicatorCategory" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory"></a>

```java
public void resetThreatIntelIndicatorCategory()
```

##### `resetThreatIntelIndicatorLastObservedAt` <a name="resetThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt"></a>

```java
public void resetThreatIntelIndicatorLastObservedAt()
```

##### `resetThreatIntelIndicatorSource` <a name="resetThreatIntelIndicatorSource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource"></a>

```java
public void resetThreatIntelIndicatorSource()
```

##### `resetThreatIntelIndicatorSourceUrl` <a name="resetThreatIntelIndicatorSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl"></a>

```java
public void resetThreatIntelIndicatorSourceUrl()
```

##### `resetThreatIntelIndicatorType` <a name="resetThreatIntelIndicatorType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType"></a>

```java
public void resetThreatIntelIndicatorType()
```

##### `resetThreatIntelIndicatorValue` <a name="resetThreatIntelIndicatorValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue"></a>

```java
public void resetThreatIntelIndicatorValue()
```

##### `resetTitle` <a name="resetTitle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle"></a>

```java
public void resetTitle()
```

##### `resetType` <a name="resetType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType"></a>

```java
public void resetType()
```

##### `resetUpdatedAt` <a name="resetUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt"></a>

```java
public void resetUpdatedAt()
```

##### `resetUserDefinedValues` <a name="resetUserDefinedValues" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedValues"></a>

```java
public void resetUserDefinedValues()
```

##### `resetVerificationState` <a name="resetVerificationState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState"></a>

```java
public void resetVerificationState()
```

##### `resetWorkflowStatus` <a name="resetWorkflowStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus"></a>

```java
public void resetWorkflowStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId">awsAccountId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName">awsAccountName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName">companyName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId">complianceAssociatedStandardsId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId">complianceSecurityControlId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName">complianceSecurityControlParametersName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue">complianceSecurityControlParametersValue</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus">complianceStatus</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence">confidence</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt">createdAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality">criticality</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description">description</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence">findingProviderFieldsConfidence</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality">findingProviderFieldsCriticality</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId">findingProviderFieldsRelatedFindingsId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn">findingProviderFieldsRelatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel">findingProviderFieldsSeverityLabel</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal">findingProviderFieldsSeverityOriginal</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes">findingProviderFieldsTypes</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt">firstObservedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId">generatorId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id">id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword">keyword</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt">lastObservedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName">malwareName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath">malwarePath</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState">malwareState</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType">malwareType</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain">networkDestinationDomain</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv4">networkDestinationIpv4</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv6">networkDestinationIpv6</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort">networkDestinationPort</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection">networkDirection</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol">networkProtocol</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain">networkSourceDomain</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv4">networkSourceIpv4</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv6">networkSourceIpv6</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac">networkSourceMac</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort">networkSourcePort</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText">noteText</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt">noteUpdatedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy">noteUpdatedBy</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt">processLaunchedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName">processName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid">processParentPid</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath">processPath</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid">processPid</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt">processTerminatedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn">productArn</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields">productFields</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName">productName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText">recommendationText</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState">recordState</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId">relatedFindingsId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn">relatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn">resourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId">resourceAwsEc2InstanceImageId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv4Addresses">resourceAwsEc2InstanceIpv4Addresses</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv6Addresses">resourceAwsEc2InstanceIpv6Addresses</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName">resourceAwsEc2InstanceKeyName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt">resourceAwsEc2InstanceLaunchedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId">resourceAwsEc2InstanceSubnetId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType">resourceAwsEc2InstanceType</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId">resourceAwsEc2InstanceVpcId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt">resourceAwsIamAccessKeyCreatedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus">resourceAwsIamAccessKeyStatus</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName">resourceAwsIamAccessKeyUserName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId">resourceAwsS3BucketOwnerId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName">resourceAwsS3BucketOwnerName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId">resourceContainerImageId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName">resourceContainerImageName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt">resourceContainerLaunchedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName">resourceContainerName</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther">resourceDetailsOther</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId">resourceId</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition">resourcePartition</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion">resourceRegion</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags">resourceTags</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType">resourceType</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel">severityLabel</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl">sourceUrl</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory">threatIntelIndicatorCategory</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt">threatIntelIndicatorLastObservedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource">threatIntelIndicatorSource</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl">threatIntelIndicatorSourceUrl</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType">threatIntelIndicatorType</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue">threatIntelIndicatorValue</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title">title</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type">type</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt">updatedAt</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedValues">userDefinedValues</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState">verificationState</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus">workflowStatus</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput">awsAccountIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput">awsAccountNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput">companyNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput">complianceAssociatedStandardsIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput">complianceSecurityControlIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput">complianceSecurityControlParametersNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput">complianceSecurityControlParametersValueInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput">complianceStatusInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput">confidenceInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput">createdAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput">criticalityInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput">descriptionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput">findingProviderFieldsConfidenceInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput">findingProviderFieldsCriticalityInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput">findingProviderFieldsRelatedFindingsIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput">findingProviderFieldsRelatedFindingsProductArnInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput">findingProviderFieldsSeverityLabelInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput">findingProviderFieldsSeverityOriginalInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput">findingProviderFieldsTypesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput">firstObservedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput">generatorIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput">idInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput">keywordInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput">lastObservedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput">malwareNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput">malwarePathInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput">malwareStateInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput">malwareTypeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput">networkDestinationDomainInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv4Input">networkDestinationIpv4Input</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv6Input">networkDestinationIpv6Input</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput">networkDestinationPortInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput">networkDirectionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput">networkProtocolInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput">networkSourceDomainInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv4Input">networkSourceIpv4Input</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv6Input">networkSourceIpv6Input</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput">networkSourceMacInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput">networkSourcePortInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput">noteTextInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput">noteUpdatedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput">noteUpdatedByInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput">processLaunchedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput">processNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput">processParentPidInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput">processPathInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput">processPidInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput">processTerminatedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput">productArnInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput">productFieldsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput">productNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput">recommendationTextInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput">recordStateInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput">relatedFindingsIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput">relatedFindingsProductArnInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput">resourceAwsEc2InstanceIamInstanceProfileArnInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput">resourceAwsEc2InstanceImageIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv4AddressesInput">resourceAwsEc2InstanceIpv4AddressesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv6AddressesInput">resourceAwsEc2InstanceIpv6AddressesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput">resourceAwsEc2InstanceKeyNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput">resourceAwsEc2InstanceLaunchedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput">resourceAwsEc2InstanceSubnetIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput">resourceAwsEc2InstanceTypeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput">resourceAwsEc2InstanceVpcIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput">resourceAwsIamAccessKeyCreatedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput">resourceAwsIamAccessKeyStatusInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput">resourceAwsIamAccessKeyUserNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput">resourceAwsS3BucketOwnerIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput">resourceAwsS3BucketOwnerNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput">resourceContainerImageIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput">resourceContainerImageNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput">resourceContainerLaunchedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput">resourceContainerNameInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput">resourceDetailsOtherInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput">resourceIdInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput">resourcePartitionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput">resourceRegionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput">resourceTagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput">resourceTypeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput">severityLabelInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput">sourceUrlInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput">threatIntelIndicatorCategoryInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput">threatIntelIndicatorLastObservedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput">threatIntelIndicatorSourceInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput">threatIntelIndicatorSourceUrlInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput">threatIntelIndicatorTypeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput">threatIntelIndicatorValueInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput">titleInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput">typeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput">updatedAtInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedValuesInput">userDefinedValuesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput">verificationStateInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput">workflowStatusInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `awsAccountId`<sup>Required</sup> <a name="awsAccountId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId"></a>

```java
public SecurityhubInsightFiltersIdList getAwsAccountId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `awsAccountName`<sup>Required</sup> <a name="awsAccountName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName"></a>

```java
public SecurityhubInsightFiltersIdList getAwsAccountName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `companyName`<sup>Required</sup> <a name="companyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName"></a>

```java
public SecurityhubInsightFiltersIdList getCompanyName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceAssociatedStandardsId`<sup>Required</sup> <a name="complianceAssociatedStandardsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId"></a>

```java
public SecurityhubInsightFiltersIdList getComplianceAssociatedStandardsId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceSecurityControlId`<sup>Required</sup> <a name="complianceSecurityControlId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId"></a>

```java
public SecurityhubInsightFiltersIdList getComplianceSecurityControlId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceSecurityControlParametersName`<sup>Required</sup> <a name="complianceSecurityControlParametersName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName"></a>

```java
public SecurityhubInsightFiltersIdList getComplianceSecurityControlParametersName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceSecurityControlParametersValue`<sup>Required</sup> <a name="complianceSecurityControlParametersValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue"></a>

```java
public SecurityhubInsightFiltersIdList getComplianceSecurityControlParametersValue();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceStatus`<sup>Required</sup> <a name="complianceStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus"></a>

```java
public SecurityhubInsightFiltersIdList getComplianceStatus();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `confidence`<sup>Required</sup> <a name="confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence"></a>

```java
public SecurityhubInsightFiltersConfidenceList getConfidence();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getCreatedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `criticality`<sup>Required</sup> <a name="criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality"></a>

```java
public SecurityhubInsightFiltersConfidenceList getCriticality();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description"></a>

```java
public SecurityhubInsightFiltersIdList getDescription();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsConfidence`<sup>Required</sup> <a name="findingProviderFieldsConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence"></a>

```java
public SecurityhubInsightFiltersConfidenceList getFindingProviderFieldsConfidence();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `findingProviderFieldsCriticality`<sup>Required</sup> <a name="findingProviderFieldsCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality"></a>

```java
public SecurityhubInsightFiltersConfidenceList getFindingProviderFieldsCriticality();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `findingProviderFieldsRelatedFindingsId`<sup>Required</sup> <a name="findingProviderFieldsRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId"></a>

```java
public SecurityhubInsightFiltersIdList getFindingProviderFieldsRelatedFindingsId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsRelatedFindingsProductArn`<sup>Required</sup> <a name="findingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```java
public SecurityhubInsightFiltersIdList getFindingProviderFieldsRelatedFindingsProductArn();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsSeverityLabel`<sup>Required</sup> <a name="findingProviderFieldsSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel"></a>

```java
public SecurityhubInsightFiltersIdList getFindingProviderFieldsSeverityLabel();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsSeverityOriginal`<sup>Required</sup> <a name="findingProviderFieldsSeverityOriginal" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal"></a>

```java
public SecurityhubInsightFiltersIdList getFindingProviderFieldsSeverityOriginal();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsTypes`<sup>Required</sup> <a name="findingProviderFieldsTypes" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes"></a>

```java
public SecurityhubInsightFiltersIdList getFindingProviderFieldsTypes();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `firstObservedAt`<sup>Required</sup> <a name="firstObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getFirstObservedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `generatorId`<sup>Required</sup> <a name="generatorId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId"></a>

```java
public SecurityhubInsightFiltersIdList getGeneratorId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id"></a>

```java
public SecurityhubInsightFiltersIdList getId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `keyword`<sup>Required</sup> <a name="keyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword"></a>

```java
public SecurityhubInsightFiltersKeywordList getKeyword();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a>

---

##### `lastObservedAt`<sup>Required</sup> <a name="lastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getLastObservedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `malwareName`<sup>Required</sup> <a name="malwareName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName"></a>

```java
public SecurityhubInsightFiltersIdList getMalwareName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `malwarePath`<sup>Required</sup> <a name="malwarePath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath"></a>

```java
public SecurityhubInsightFiltersIdList getMalwarePath();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `malwareState`<sup>Required</sup> <a name="malwareState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState"></a>

```java
public SecurityhubInsightFiltersIdList getMalwareState();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `malwareType`<sup>Required</sup> <a name="malwareType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType"></a>

```java
public SecurityhubInsightFiltersIdList getMalwareType();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkDestinationDomain`<sup>Required</sup> <a name="networkDestinationDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain"></a>

```java
public SecurityhubInsightFiltersIdList getNetworkDestinationDomain();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkDestinationIpv4`<sup>Required</sup> <a name="networkDestinationIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv4"></a>

```java
public SecurityhubInsightFiltersNetworkSourceIpv4List getNetworkDestinationIpv4();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `networkDestinationIpv6`<sup>Required</sup> <a name="networkDestinationIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv6"></a>

```java
public SecurityhubInsightFiltersNetworkSourceIpv4List getNetworkDestinationIpv6();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `networkDestinationPort`<sup>Required</sup> <a name="networkDestinationPort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort"></a>

```java
public SecurityhubInsightFiltersConfidenceList getNetworkDestinationPort();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `networkDirection`<sup>Required</sup> <a name="networkDirection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection"></a>

```java
public SecurityhubInsightFiltersIdList getNetworkDirection();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkProtocol`<sup>Required</sup> <a name="networkProtocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol"></a>

```java
public SecurityhubInsightFiltersIdList getNetworkProtocol();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkSourceDomain`<sup>Required</sup> <a name="networkSourceDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain"></a>

```java
public SecurityhubInsightFiltersIdList getNetworkSourceDomain();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkSourceIpv4`<sup>Required</sup> <a name="networkSourceIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv4"></a>

```java
public SecurityhubInsightFiltersNetworkSourceIpv4List getNetworkSourceIpv4();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `networkSourceIpv6`<sup>Required</sup> <a name="networkSourceIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv6"></a>

```java
public SecurityhubInsightFiltersNetworkSourceIpv4List getNetworkSourceIpv6();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `networkSourceMac`<sup>Required</sup> <a name="networkSourceMac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac"></a>

```java
public SecurityhubInsightFiltersIdList getNetworkSourceMac();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkSourcePort`<sup>Required</sup> <a name="networkSourcePort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort"></a>

```java
public SecurityhubInsightFiltersConfidenceList getNetworkSourcePort();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `noteText`<sup>Required</sup> <a name="noteText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText"></a>

```java
public SecurityhubInsightFiltersIdList getNoteText();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `noteUpdatedAt`<sup>Required</sup> <a name="noteUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getNoteUpdatedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `noteUpdatedBy`<sup>Required</sup> <a name="noteUpdatedBy" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy"></a>

```java
public SecurityhubInsightFiltersIdList getNoteUpdatedBy();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `processLaunchedAt`<sup>Required</sup> <a name="processLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getProcessLaunchedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `processName`<sup>Required</sup> <a name="processName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName"></a>

```java
public SecurityhubInsightFiltersIdList getProcessName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `processParentPid`<sup>Required</sup> <a name="processParentPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid"></a>

```java
public SecurityhubInsightFiltersConfidenceList getProcessParentPid();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `processPath`<sup>Required</sup> <a name="processPath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath"></a>

```java
public SecurityhubInsightFiltersIdList getProcessPath();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `processPid`<sup>Required</sup> <a name="processPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid"></a>

```java
public SecurityhubInsightFiltersConfidenceList getProcessPid();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `processTerminatedAt`<sup>Required</sup> <a name="processTerminatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getProcessTerminatedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `productArn`<sup>Required</sup> <a name="productArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn"></a>

```java
public SecurityhubInsightFiltersIdList getProductArn();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `productFields`<sup>Required</sup> <a name="productFields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields"></a>

```java
public SecurityhubInsightFiltersResourceTagsList getProductFields();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `productName`<sup>Required</sup> <a name="productName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName"></a>

```java
public SecurityhubInsightFiltersIdList getProductName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `recommendationText`<sup>Required</sup> <a name="recommendationText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText"></a>

```java
public SecurityhubInsightFiltersIdList getRecommendationText();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `recordState`<sup>Required</sup> <a name="recordState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState"></a>

```java
public SecurityhubInsightFiltersIdList getRecordState();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `relatedFindingsId`<sup>Required</sup> <a name="relatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId"></a>

```java
public SecurityhubInsightFiltersIdList getRelatedFindingsId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `relatedFindingsProductArn`<sup>Required</sup> <a name="relatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn"></a>

```java
public SecurityhubInsightFiltersIdList getRelatedFindingsProductArn();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceIamInstanceProfileArn`<sup>Required</sup> <a name="resourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsEc2InstanceIamInstanceProfileArn();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceImageId`<sup>Required</sup> <a name="resourceAwsEc2InstanceImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsEc2InstanceImageId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceIpv4Addresses`<sup>Required</sup> <a name="resourceAwsEc2InstanceIpv4Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv4Addresses"></a>

```java
public SecurityhubInsightFiltersNetworkSourceIpv4List getResourceAwsEc2InstanceIpv4Addresses();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `resourceAwsEc2InstanceIpv6Addresses`<sup>Required</sup> <a name="resourceAwsEc2InstanceIpv6Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv6Addresses"></a>

```java
public SecurityhubInsightFiltersNetworkSourceIpv4List getResourceAwsEc2InstanceIpv6Addresses();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `resourceAwsEc2InstanceKeyName`<sup>Required</sup> <a name="resourceAwsEc2InstanceKeyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsEc2InstanceKeyName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceLaunchedAt`<sup>Required</sup> <a name="resourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getResourceAwsEc2InstanceLaunchedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `resourceAwsEc2InstanceSubnetId`<sup>Required</sup> <a name="resourceAwsEc2InstanceSubnetId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsEc2InstanceSubnetId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceType`<sup>Required</sup> <a name="resourceAwsEc2InstanceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsEc2InstanceType();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceVpcId`<sup>Required</sup> <a name="resourceAwsEc2InstanceVpcId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsEc2InstanceVpcId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamAccessKeyCreatedAt`<sup>Required</sup> <a name="resourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getResourceAwsIamAccessKeyCreatedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `resourceAwsIamAccessKeyStatus`<sup>Required</sup> <a name="resourceAwsIamAccessKeyStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsIamAccessKeyStatus();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamAccessKeyUserName`<sup>Required</sup> <a name="resourceAwsIamAccessKeyUserName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsIamAccessKeyUserName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsS3BucketOwnerId`<sup>Required</sup> <a name="resourceAwsS3BucketOwnerId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsS3BucketOwnerId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsS3BucketOwnerName`<sup>Required</sup> <a name="resourceAwsS3BucketOwnerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName"></a>

```java
public SecurityhubInsightFiltersIdList getResourceAwsS3BucketOwnerName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceContainerImageId`<sup>Required</sup> <a name="resourceContainerImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId"></a>

```java
public SecurityhubInsightFiltersIdList getResourceContainerImageId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceContainerImageName`<sup>Required</sup> <a name="resourceContainerImageName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName"></a>

```java
public SecurityhubInsightFiltersIdList getResourceContainerImageName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceContainerLaunchedAt`<sup>Required</sup> <a name="resourceContainerLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getResourceContainerLaunchedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `resourceContainerName`<sup>Required</sup> <a name="resourceContainerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName"></a>

```java
public SecurityhubInsightFiltersIdList getResourceContainerName();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceDetailsOther`<sup>Required</sup> <a name="resourceDetailsOther" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther"></a>

```java
public SecurityhubInsightFiltersResourceTagsList getResourceDetailsOther();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `resourceId`<sup>Required</sup> <a name="resourceId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId"></a>

```java
public SecurityhubInsightFiltersIdList getResourceId();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourcePartition`<sup>Required</sup> <a name="resourcePartition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition"></a>

```java
public SecurityhubInsightFiltersIdList getResourcePartition();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceRegion`<sup>Required</sup> <a name="resourceRegion" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion"></a>

```java
public SecurityhubInsightFiltersIdList getResourceRegion();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceTags`<sup>Required</sup> <a name="resourceTags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags"></a>

```java
public SecurityhubInsightFiltersResourceTagsList getResourceTags();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `resourceType`<sup>Required</sup> <a name="resourceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType"></a>

```java
public SecurityhubInsightFiltersIdList getResourceType();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `severityLabel`<sup>Required</sup> <a name="severityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel"></a>

```java
public SecurityhubInsightFiltersIdList getSeverityLabel();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `sourceUrl`<sup>Required</sup> <a name="sourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl"></a>

```java
public SecurityhubInsightFiltersIdList getSourceUrl();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorCategory`<sup>Required</sup> <a name="threatIntelIndicatorCategory" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory"></a>

```java
public SecurityhubInsightFiltersIdList getThreatIntelIndicatorCategory();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorLastObservedAt`<sup>Required</sup> <a name="threatIntelIndicatorLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getThreatIntelIndicatorLastObservedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `threatIntelIndicatorSource`<sup>Required</sup> <a name="threatIntelIndicatorSource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource"></a>

```java
public SecurityhubInsightFiltersIdList getThreatIntelIndicatorSource();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorSourceUrl`<sup>Required</sup> <a name="threatIntelIndicatorSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl"></a>

```java
public SecurityhubInsightFiltersIdList getThreatIntelIndicatorSourceUrl();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorType`<sup>Required</sup> <a name="threatIntelIndicatorType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType"></a>

```java
public SecurityhubInsightFiltersIdList getThreatIntelIndicatorType();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorValue`<sup>Required</sup> <a name="threatIntelIndicatorValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue"></a>

```java
public SecurityhubInsightFiltersIdList getThreatIntelIndicatorValue();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `title`<sup>Required</sup> <a name="title" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title"></a>

```java
public SecurityhubInsightFiltersIdList getTitle();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type"></a>

```java
public SecurityhubInsightFiltersIdList getType();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt"></a>

```java
public SecurityhubInsightFiltersCreatedAtList getUpdatedAt();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `userDefinedValues`<sup>Required</sup> <a name="userDefinedValues" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedValues"></a>

```java
public SecurityhubInsightFiltersResourceTagsList getUserDefinedValues();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `verificationState`<sup>Required</sup> <a name="verificationState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState"></a>

```java
public SecurityhubInsightFiltersIdList getVerificationState();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `workflowStatus`<sup>Required</sup> <a name="workflowStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus"></a>

```java
public SecurityhubInsightFiltersIdList getWorkflowStatus();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `awsAccountIdInput`<sup>Optional</sup> <a name="awsAccountIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersAwsAccountId> getAwsAccountIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>>

---

##### `awsAccountNameInput`<sup>Optional</sup> <a name="awsAccountNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersAwsAccountName> getAwsAccountNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>>

---

##### `companyNameInput`<sup>Optional</sup> <a name="companyNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersCompanyName> getCompanyNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>>

---

##### `complianceAssociatedStandardsIdInput`<sup>Optional</sup> <a name="complianceAssociatedStandardsIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceAssociatedStandardsId> getComplianceAssociatedStandardsIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>>

---

##### `complianceSecurityControlIdInput`<sup>Optional</sup> <a name="complianceSecurityControlIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlId> getComplianceSecurityControlIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>>

---

##### `complianceSecurityControlParametersNameInput`<sup>Optional</sup> <a name="complianceSecurityControlParametersNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlParametersName> getComplianceSecurityControlParametersNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>>

---

##### `complianceSecurityControlParametersValueInput`<sup>Optional</sup> <a name="complianceSecurityControlParametersValueInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceSecurityControlParametersValue> getComplianceSecurityControlParametersValueInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>>

---

##### `complianceStatusInput`<sup>Optional</sup> <a name="complianceStatusInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersComplianceStatus> getComplianceStatusInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>>

---

##### `confidenceInput`<sup>Optional</sup> <a name="confidenceInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersConfidence> getConfidenceInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>>

---

##### `createdAtInput`<sup>Optional</sup> <a name="createdAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersCreatedAt> getCreatedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>>

---

##### `criticalityInput`<sup>Optional</sup> <a name="criticalityInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersCriticality> getCriticalityInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>>

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersDescription> getDescriptionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>>

---

##### `findingProviderFieldsConfidenceInput`<sup>Optional</sup> <a name="findingProviderFieldsConfidenceInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsConfidence> getFindingProviderFieldsConfidenceInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>>

---

##### `findingProviderFieldsCriticalityInput`<sup>Optional</sup> <a name="findingProviderFieldsCriticalityInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsCriticality> getFindingProviderFieldsCriticalityInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>>

---

##### `findingProviderFieldsRelatedFindingsIdInput`<sup>Optional</sup> <a name="findingProviderFieldsRelatedFindingsIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId> getFindingProviderFieldsRelatedFindingsIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>>

---

##### `findingProviderFieldsRelatedFindingsProductArnInput`<sup>Optional</sup> <a name="findingProviderFieldsRelatedFindingsProductArnInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn> getFindingProviderFieldsRelatedFindingsProductArnInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>>

---

##### `findingProviderFieldsSeverityLabelInput`<sup>Optional</sup> <a name="findingProviderFieldsSeverityLabelInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel> getFindingProviderFieldsSeverityLabelInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>>

---

##### `findingProviderFieldsSeverityOriginalInput`<sup>Optional</sup> <a name="findingProviderFieldsSeverityOriginalInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal> getFindingProviderFieldsSeverityOriginalInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>>

---

##### `findingProviderFieldsTypesInput`<sup>Optional</sup> <a name="findingProviderFieldsTypesInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFindingProviderFieldsTypes> getFindingProviderFieldsTypesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>>

---

##### `firstObservedAtInput`<sup>Optional</sup> <a name="firstObservedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersFirstObservedAt> getFirstObservedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>>

---

##### `generatorIdInput`<sup>Optional</sup> <a name="generatorIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersGeneratorId> getGeneratorIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersId> getIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>>

---

##### `keywordInput`<sup>Optional</sup> <a name="keywordInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersKeyword> getKeywordInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>>

---

##### `lastObservedAtInput`<sup>Optional</sup> <a name="lastObservedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersLastObservedAt> getLastObservedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>>

---

##### `malwareNameInput`<sup>Optional</sup> <a name="malwareNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersMalwareName> getMalwareNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>>

---

##### `malwarePathInput`<sup>Optional</sup> <a name="malwarePathInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersMalwarePath> getMalwarePathInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>>

---

##### `malwareStateInput`<sup>Optional</sup> <a name="malwareStateInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersMalwareState> getMalwareStateInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>>

---

##### `malwareTypeInput`<sup>Optional</sup> <a name="malwareTypeInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersMalwareType> getMalwareTypeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>>

---

##### `networkDestinationDomainInput`<sup>Optional</sup> <a name="networkDestinationDomainInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationDomain> getNetworkDestinationDomainInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>>

---

##### `networkDestinationIpv4Input`<sup>Optional</sup> <a name="networkDestinationIpv4Input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv4Input"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationIpv4> getNetworkDestinationIpv4Input();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>>

---

##### `networkDestinationIpv6Input`<sup>Optional</sup> <a name="networkDestinationIpv6Input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv6Input"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationIpv6> getNetworkDestinationIpv6Input();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>>

---

##### `networkDestinationPortInput`<sup>Optional</sup> <a name="networkDestinationPortInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDestinationPort> getNetworkDestinationPortInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>>

---

##### `networkDirectionInput`<sup>Optional</sup> <a name="networkDirectionInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkDirection> getNetworkDirectionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>>

---

##### `networkProtocolInput`<sup>Optional</sup> <a name="networkProtocolInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkProtocol> getNetworkProtocolInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>>

---

##### `networkSourceDomainInput`<sup>Optional</sup> <a name="networkSourceDomainInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceDomain> getNetworkSourceDomainInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>>

---

##### `networkSourceIpv4Input`<sup>Optional</sup> <a name="networkSourceIpv4Input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv4Input"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceIpv4> getNetworkSourceIpv4Input();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>>

---

##### `networkSourceIpv6Input`<sup>Optional</sup> <a name="networkSourceIpv6Input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv6Input"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceIpv6> getNetworkSourceIpv6Input();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>>

---

##### `networkSourceMacInput`<sup>Optional</sup> <a name="networkSourceMacInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourceMac> getNetworkSourceMacInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>>

---

##### `networkSourcePortInput`<sup>Optional</sup> <a name="networkSourcePortInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNetworkSourcePort> getNetworkSourcePortInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>>

---

##### `noteTextInput`<sup>Optional</sup> <a name="noteTextInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNoteText> getNoteTextInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>>

---

##### `noteUpdatedAtInput`<sup>Optional</sup> <a name="noteUpdatedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNoteUpdatedAt> getNoteUpdatedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>>

---

##### `noteUpdatedByInput`<sup>Optional</sup> <a name="noteUpdatedByInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersNoteUpdatedBy> getNoteUpdatedByInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>>

---

##### `processLaunchedAtInput`<sup>Optional</sup> <a name="processLaunchedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessLaunchedAt> getProcessLaunchedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>>

---

##### `processNameInput`<sup>Optional</sup> <a name="processNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessName> getProcessNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>>

---

##### `processParentPidInput`<sup>Optional</sup> <a name="processParentPidInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessParentPid> getProcessParentPidInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>>

---

##### `processPathInput`<sup>Optional</sup> <a name="processPathInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessPath> getProcessPathInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>>

---

##### `processPidInput`<sup>Optional</sup> <a name="processPidInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessPid> getProcessPidInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>>

---

##### `processTerminatedAtInput`<sup>Optional</sup> <a name="processTerminatedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProcessTerminatedAt> getProcessTerminatedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>>

---

##### `productArnInput`<sup>Optional</sup> <a name="productArnInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProductArn> getProductArnInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>>

---

##### `productFieldsInput`<sup>Optional</sup> <a name="productFieldsInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProductFields> getProductFieldsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>>

---

##### `productNameInput`<sup>Optional</sup> <a name="productNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersProductName> getProductNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>>

---

##### `recommendationTextInput`<sup>Optional</sup> <a name="recommendationTextInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersRecommendationText> getRecommendationTextInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>>

---

##### `recordStateInput`<sup>Optional</sup> <a name="recordStateInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersRecordState> getRecordStateInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>>

---

##### `relatedFindingsIdInput`<sup>Optional</sup> <a name="relatedFindingsIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersRelatedFindingsId> getRelatedFindingsIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>>

---

##### `relatedFindingsProductArnInput`<sup>Optional</sup> <a name="relatedFindingsProductArnInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersRelatedFindingsProductArn> getRelatedFindingsProductArnInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>>

---

##### `resourceAwsEc2InstanceIamInstanceProfileArnInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIamInstanceProfileArnInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn> getResourceAwsEc2InstanceIamInstanceProfileArnInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>>

---

##### `resourceAwsEc2InstanceImageIdInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceImageIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceImageId> getResourceAwsEc2InstanceImageIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>>

---

##### `resourceAwsEc2InstanceIpv4AddressesInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIpv4AddressesInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv4AddressesInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses> getResourceAwsEc2InstanceIpv4AddressesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>>

---

##### `resourceAwsEc2InstanceIpv6AddressesInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIpv6AddressesInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv6AddressesInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses> getResourceAwsEc2InstanceIpv6AddressesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>>

---

##### `resourceAwsEc2InstanceKeyNameInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceKeyNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName> getResourceAwsEc2InstanceKeyNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>>

---

##### `resourceAwsEc2InstanceLaunchedAtInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceLaunchedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt> getResourceAwsEc2InstanceLaunchedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>>

---

##### `resourceAwsEc2InstanceSubnetIdInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceSubnetIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId> getResourceAwsEc2InstanceSubnetIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>>

---

##### `resourceAwsEc2InstanceTypeInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceTypeInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceType> getResourceAwsEc2InstanceTypeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>>

---

##### `resourceAwsEc2InstanceVpcIdInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceVpcIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId> getResourceAwsEc2InstanceVpcIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>>

---

##### `resourceAwsIamAccessKeyCreatedAtInput`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyCreatedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt> getResourceAwsIamAccessKeyCreatedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>>

---

##### `resourceAwsIamAccessKeyStatusInput`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyStatusInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus> getResourceAwsIamAccessKeyStatusInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>>

---

##### `resourceAwsIamAccessKeyUserNameInput`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyUserNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName> getResourceAwsIamAccessKeyUserNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>>

---

##### `resourceAwsS3BucketOwnerIdInput`<sup>Optional</sup> <a name="resourceAwsS3BucketOwnerIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsS3BucketOwnerId> getResourceAwsS3BucketOwnerIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>>

---

##### `resourceAwsS3BucketOwnerNameInput`<sup>Optional</sup> <a name="resourceAwsS3BucketOwnerNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceAwsS3BucketOwnerName> getResourceAwsS3BucketOwnerNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>>

---

##### `resourceContainerImageIdInput`<sup>Optional</sup> <a name="resourceContainerImageIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerImageId> getResourceContainerImageIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>>

---

##### `resourceContainerImageNameInput`<sup>Optional</sup> <a name="resourceContainerImageNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerImageName> getResourceContainerImageNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>>

---

##### `resourceContainerLaunchedAtInput`<sup>Optional</sup> <a name="resourceContainerLaunchedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerLaunchedAt> getResourceContainerLaunchedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>>

---

##### `resourceContainerNameInput`<sup>Optional</sup> <a name="resourceContainerNameInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceContainerName> getResourceContainerNameInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>>

---

##### `resourceDetailsOtherInput`<sup>Optional</sup> <a name="resourceDetailsOtherInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceDetailsOther> getResourceDetailsOtherInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>>

---

##### `resourceIdInput`<sup>Optional</sup> <a name="resourceIdInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceId> getResourceIdInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>>

---

##### `resourcePartitionInput`<sup>Optional</sup> <a name="resourcePartitionInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourcePartition> getResourcePartitionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>>

---

##### `resourceRegionInput`<sup>Optional</sup> <a name="resourceRegionInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceRegion> getResourceRegionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>>

---

##### `resourceTagsInput`<sup>Optional</sup> <a name="resourceTagsInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceTags> getResourceTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>>

---

##### `resourceTypeInput`<sup>Optional</sup> <a name="resourceTypeInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceType> getResourceTypeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>>

---

##### `severityLabelInput`<sup>Optional</sup> <a name="severityLabelInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersSeverityLabel> getSeverityLabelInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>>

---

##### `sourceUrlInput`<sup>Optional</sup> <a name="sourceUrlInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersSourceUrl> getSourceUrlInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>>

---

##### `threatIntelIndicatorCategoryInput`<sup>Optional</sup> <a name="threatIntelIndicatorCategoryInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorCategory> getThreatIntelIndicatorCategoryInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>>

---

##### `threatIntelIndicatorLastObservedAtInput`<sup>Optional</sup> <a name="threatIntelIndicatorLastObservedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt> getThreatIntelIndicatorLastObservedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>>

---

##### `threatIntelIndicatorSourceInput`<sup>Optional</sup> <a name="threatIntelIndicatorSourceInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorSource> getThreatIntelIndicatorSourceInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>>

---

##### `threatIntelIndicatorSourceUrlInput`<sup>Optional</sup> <a name="threatIntelIndicatorSourceUrlInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl> getThreatIntelIndicatorSourceUrlInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>>

---

##### `threatIntelIndicatorTypeInput`<sup>Optional</sup> <a name="threatIntelIndicatorTypeInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorType> getThreatIntelIndicatorTypeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>>

---

##### `threatIntelIndicatorValueInput`<sup>Optional</sup> <a name="threatIntelIndicatorValueInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersThreatIntelIndicatorValue> getThreatIntelIndicatorValueInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>>

---

##### `titleInput`<sup>Optional</sup> <a name="titleInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersTitle> getTitleInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>>

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersType> getTypeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>>

---

##### `updatedAtInput`<sup>Optional</sup> <a name="updatedAtInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersUpdatedAt> getUpdatedAtInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>>

---

##### `userDefinedValuesInput`<sup>Optional</sup> <a name="userDefinedValuesInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedValuesInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersUserDefinedValues> getUserDefinedValuesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>>

---

##### `verificationStateInput`<sup>Optional</sup> <a name="verificationStateInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersVerificationState> getVerificationStateInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>>

---

##### `workflowStatusInput`<sup>Optional</sup> <a name="workflowStatusInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersWorkflowStatus> getWorkflowStatusInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue"></a>

```java
public SecurityhubInsightFilters getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---


### SecurityhubInsightFiltersResourceTagsList <a name="SecurityhubInsightFiltersResourceTagsList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceTagsList;

new SecurityhubInsightFiltersResourceTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get"></a>

```java
public SecurityhubInsightFiltersResourceTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<SecurityhubInsightFiltersResourceTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>>

---


### SecurityhubInsightFiltersResourceTagsOutputReference <a name="SecurityhubInsightFiltersResourceTagsOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.securityhub_insight.SecurityhubInsightFiltersResourceTagsOutputReference;

new SecurityhubInsightFiltersResourceTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput">comparisonInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison">comparison</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `comparisonInput`<sup>Optional</sup> <a name="comparisonInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput"></a>

```java
public java.lang.String getComparisonInput();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison"></a>

```java
public java.lang.String getComparison();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|SecurityhubInsightFiltersResourceTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>

---



